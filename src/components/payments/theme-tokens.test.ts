import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dir, '../../..')
const files = [
  'src/components/payments/connect-bank-account-card.tsx',
  'src/components/payments/stripe-connect-status-badge.tsx',
]
const hardcoded = /\b(?:[a-z-]+:)*[a-z-]+-(?:green|yellow)-\d{2,3}(?:\/\d+)?\b/g

describe('stripe connect theme tokens', () => {
  for (const file of files) {
    test(`${file} has no green-* or yellow-* utility classes`, () => {
      const source = readFileSync(join(root, file), 'utf8')
      expect(source.match(hardcoded) ?? []).toEqual([])
    })
  }
})
