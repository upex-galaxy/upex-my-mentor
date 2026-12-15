import { describe, expect, test } from 'bun:test'
import { formatSkillLabel, normalizeSkillOptions } from './skill-labels'

describe('mentor-discovery skill labels', () => {
  test('canonicalizes known acronyms and deduplicates case variants', () => {
    const normalized = normalizeSkillOptions([
      'Aws',
      'AWS',
      'qa',
      'typescript',
      'zzmymnone942',
    ])

    expect(normalized).toEqual([
      { label: 'AWS', value: 'AWS' },
      { label: 'QA', value: 'qa' },
      { label: 'TypeScript', value: 'typescript' },
    ])
  })

  test('formats individual skill labels while keeping unknown skills intact', () => {
    expect(formatSkillLabel('aws')).toBe('AWS')
    expect(formatSkillLabel('Product Design')).toBe('Product Design')
  })
})
