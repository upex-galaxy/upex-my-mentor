import { describe, expect, test } from 'bun:test'
import { isSvgUrl } from './utils'

describe('isSvgUrl', () => {
  test('returns true for DiceBear avatar URLs', () => {
    expect(isSvgUrl('https://api.dicebear.com/7.x/avataaars/svg?seed=Alice')).toBe(true)
    expect(isSvgUrl('https://api.dicebear.com/9.x/initials/svg?seed=mentor-1')).toBe(true)
    expect(isSvgUrl('https://API.DICEBEAR.COM/7.x/bottts/svg?seed=Bob')).toBe(true)
  })

  test('returns true for generic .svg and /svg URLs', () => {
    expect(isSvgUrl('https://cdn.example.com/avatars/user.svg')).toBe(true)
    expect(isSvgUrl('https://cdn.example.com/avatars/user.SVG?v=2')).toBe(true)
    expect(isSvgUrl('https://avatars.example.com/v1/svg?name=Test')).toBe(true)
  })

  test('returns false for raster image URLs', () => {
    expect(
      isSvgUrl('https://ionevzckjyxtpmyenbxc.supabase.co/storage/v1/object/public/avatars/user.png')
    ).toBe(false)
    expect(isSvgUrl('https://cdn.example.com/photos/avatar.jpg')).toBe(false)
    expect(isSvgUrl('https://cdn.example.com/photos/avatar.jpeg')).toBe(false)
    expect(isSvgUrl('https://cdn.example.com/photos/avatar.webp')).toBe(false)
  })

  test('returns false for empty or missing URLs', () => {
    expect(isSvgUrl('')).toBe(false)
    expect(isSvgUrl(null)).toBe(false)
    expect(isSvgUrl(undefined)).toBe(false)
  })
})
