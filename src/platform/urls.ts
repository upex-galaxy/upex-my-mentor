export const APP_URLS = {
  development: 'http://localhost:3000',
  staging: 'https://staging-upexmymentor.vercel.app',
  production: 'https://upexmymentor.vercel.app',
} as const

export type AppEnvironment = keyof typeof APP_URLS

export function getEnvironment(): AppEnvironment {
  if (process.env.VERCEL_ENV === 'production') {
    return 'production'
  }

  if (process.env.VERCEL_ENV === 'preview') {
    return 'staging'
  }

  return 'development'
}

export function getBaseUrl(): string {
  const env = getEnvironment()
  return APP_URLS[env]
}

export function buildUrl(path: string): string {
  const baseUrl = getBaseUrl()
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${baseUrl}${normalizedPath}`
}
