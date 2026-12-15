import { NextResponse, type NextRequest } from 'next/server'
import { getQaEnvironmentStatus, handleQaSessionPost } from '@features/auth'

export async function GET() {
  const status = getQaEnvironmentStatus()
  return NextResponse.json(
    {
      enabled: status.enabled,
      status: status.enabled ? 'ready' : 'in_preparation',
    },
    {
      status: 200,
      headers: { 'Cache-Control': 'no-store' },
    }
  )
}

export async function POST(req: NextRequest) {
  return handleQaSessionPost(req)
}
