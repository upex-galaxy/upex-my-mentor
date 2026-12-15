import { describe, expect, test } from 'bun:test'
import { extractSupabaseProjectRef, getQaEnvironmentStatus } from './environment'

describe('qa environment fail-closed checks', () => {
  test('extracts project ref from supabase url', () => {
    expect(extractSupabaseProjectRef('https://isolatedref123.supabase.co')).toBe(
      'isolatedref123'
    )
    expect(extractSupabaseProjectRef(undefined)).toBeNull()
  })

  test('fails closed by default when QA_LOGIN_ENABLED is not true', () => {
    const original = process.env.QA_LOGIN_ENABLED
    delete process.env.QA_LOGIN_ENABLED
    try {
      expect(getQaEnvironmentStatus()).toEqual({
        enabled: false,
        reason: 'disabled_flag',
      })
    } finally {
      if (original !== undefined) process.env.QA_LOGIN_ENABLED = original
    }
  })
})
