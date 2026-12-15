import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import type { Database } from '@/types/supabase'
import { getQaEnvironmentStatus, isSameOriginRequest } from './environment'
import { getQaFixtureCredentials, type QaRole } from './fixtures'

interface RateBucket {
  count: number
  resetAt: number
}

const RATE_WINDOW_MS = 60_000
const RATE_LIMIT_MAX = 15
const rateBuckets = new Map<string, RateBucket>()

function isRateLimited(clientKey: string): boolean {
  const now = Date.now()
  const bucket = rateBuckets.get(clientKey)
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return false
  }
  if (bucket.count >= RATE_LIMIT_MAX) {
    return true
  }
  bucket.count += 1
  return false
}

function parseRequestedRole(body: unknown): QaRole | null {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return null
  }
  const keys = Object.keys(body as Record<string, unknown>)
  if (keys.length !== 1 || keys[0] !== 'role') {
    return null
  }
  const role = (body as { role?: unknown }).role
  if (role === 'student' || role === 'mentor') {
    return role
  }
  return null
}

function jsonNoStore(payload: unknown, status: number): NextResponse {
  return NextResponse.json(payload, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

export async function handleQaSessionPost(req: NextRequest): Promise<NextResponse> {
  const envStatus = getQaEnvironmentStatus()
  if (!envStatus.enabled) {
    return jsonNoStore(
      { error: 'QA demo login is not enabled in this environment.' },
      404
    )
  }

  if (!isSameOriginRequest(req)) {
    return jsonNoStore({ error: 'Invalid request origin.' }, 403)
  }

  const clientIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(clientIp)) {
    return jsonNoStore(
      { error: 'Too many requests. Please wait a moment and retry.' },
      429
    )
  }

  let parsedBody: unknown
  try {
    parsedBody = await req.json()
  } catch {
    return jsonNoStore({ error: 'Invalid JSON payload.' }, 400)
  }

  const role = parseRequestedRole(parsedBody)
  if (!role) {
    return jsonNoStore(
      { error: 'Body must contain only {"role":"student"} or {"role":"mentor"}.' },
      400
    )
  }

  const credentials = getQaFixtureCredentials(role)
  if (!credentials) {
    return jsonNoStore(
      { error: 'QA fixture account is currently unavailable.' },
      503
    )
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!supabaseUrl || !supabaseAnonKey) {
    return jsonNoStore({ error: 'Authentication service unavailable.' }, 503)
  }

  const bufferedCookies: Array<{
    name: string
    value: string
    options?: Record<string, unknown>
  }> = []

  const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return req.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          bufferedCookies.push({
            name,
            value,
            options: options as Record<string, unknown> | undefined,
          })
        })
      },
    },
  })

  const {
    data: { user: existingUser },
  } = await supabase.auth.getUser()

  if (existingUser) {
    return jsonNoStore(
      { error: 'Active session detected. Sign out before switching QA roles.' },
      409
    )
  }

  const { data: authData, error: signInError } =
    await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    })

  if (signInError || !authData.user) {
    return jsonNoStore(
      { error: 'Unable to start QA session for the requested role.' },
      503
    )
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role, is_verified')
    .eq('id', authData.user.id)
    .single()

  const roleMatches = profile?.role === role
  const mentorVerified = role !== 'mentor' || Boolean(profile?.is_verified)

  if (profileError || !roleMatches || !mentorVerified) {
    return jsonNoStore(
      { error: 'QA fixture profile failed role verification.' },
      503
    )
  }

  const response = jsonNoStore({ role, redirectTo: '/dashboard' }, 200)
  for (const cookie of bufferedCookies) {
    response.cookies.set(cookie.name, cookie.value, cookie.options)
  }
  return response
}
