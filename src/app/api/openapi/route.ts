import { NextResponse, type NextRequest } from 'next/server'
import { generateOpenAPIDocument } from '@features/api-docs'

export async function GET(request: NextRequest) {
  try {
    const requestOrigin = request.nextUrl?.origin
    const document = generateOpenAPIDocument(
      requestOrigin && requestOrigin !== 'null' ? requestOrigin : undefined
    )

    const isProdDeployment = process.env.VERCEL_ENV === 'production'

    return NextResponse.json(document, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Cache-Control': isProdDeployment
          ? 'public, max-age=300, s-maxage=300'
          : 'no-store',
      },
    })
  } catch (error) {
    console.error('[OpenAPI] Failed to generate document:', error)

    return NextResponse.json(
      { error: 'Failed to generate OpenAPI specification' },
      { status: 500 }
    )
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
