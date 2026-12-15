const SHARED_PRODUCTION_SUPABASE_REF = 'ionevzckjyxtpmyenbxc'

export interface QaEnvironmentStatus {
  enabled: boolean
  reason: 'ok' | 'disabled_flag' | 'production_blocked' | 'unisolated_supabase' | 'missing_config'
}

export function extractSupabaseProjectRef(supabaseUrl: string | undefined): string | null {
  if (!supabaseUrl) return null
  try {
    const host = new URL(supabaseUrl).hostname
    const [ref] = host.split('.')
    return ref || null
  } catch {
    return null
  }
}

export function getQaEnvironmentStatus(): QaEnvironmentStatus {
  if (process.env.QA_LOGIN_ENABLED !== 'true') {
    return { enabled: false, reason: 'disabled_flag' }
  }

  if (process.env.VERCEL_ENV === 'production') {
    return { enabled: false, reason: 'production_blocked' }
  }

  const expectedRef = process.env.QA_STAGING_PROJECT_REF?.trim()
  const activeRef = extractSupabaseProjectRef(process.env.NEXT_PUBLIC_SUPABASE_URL)

  if (!expectedRef || !activeRef) {
    return { enabled: false, reason: 'missing_config' }
  }

  if (activeRef === SHARED_PRODUCTION_SUPABASE_REF || expectedRef !== activeRef) {
    return { enabled: false, reason: 'unisolated_supabase' }
  }

  return { enabled: true, reason: 'ok' }
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if (!origin || !host) {
    return false
  }
  try {
    const parsedOrigin = new URL(origin)
    return parsedOrigin.host === host
  } catch {
    return false
  }
}
