import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isSvgUrl(url: string | null | undefined): boolean {
  if (!url) return false
  const normalized = url.toLowerCase()
  return (
    normalized.includes('.svg')
    || normalized.includes('/svg')
    || normalized.includes('dicebear.com')
  )
}
