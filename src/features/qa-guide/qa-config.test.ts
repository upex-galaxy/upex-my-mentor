import { describe, expect, test } from 'bun:test'
import { buildQaGuideConfig, formatShortBuildSha } from './qa-config'

describe('qa-guide config', () => {
  test('has unique section anchors and valid internal paths', () => {
    const config = buildQaGuideConfig({ commitSha: 'abcdef1234567890' })
    const anchors = config.sections.map((section) => section.id)
    expect(new Set(anchors).size).toBe(anchors.length)
    expect(config.openApiAliasPath).toBe('/api/openapi.json')
    expect(config.openApiCanonicalPath).toBe('/api/openapi')
    expect(config.apiDocsPath).toBe('/api-docu')
    expect(config.buildShaShort).toBe('abcdef1')
  })

  test('falls back cleanly when commit sha is absent', () => {
    expect(formatShortBuildSha(undefined)).toBe('Versión no disponible')
    expect(formatShortBuildSha('')).toBe('Versión no disponible')
  })

  test('uses placeholders only and contains no cross-project links or literal credentials', () => {
    const config = buildQaGuideConfig()
    const serialized = JSON.stringify(config)

    expect(config.postgresTemplate).toContain('<qa_readonly_user>')
    expect(config.postgresTemplate).toContain('<encoded_password>')
    expect(config.postgresTemplate).toContain('sslmode=verify-full')

    expect(serialized).not.toContain('Demo123!')
    expect(serialized).not.toContain('mentor.demo@upexmymentor.com')
    expect(serialized).not.toContain('student.demo@upexmymentor.com')
    expect(serialized.toLowerCase()).not.toContain('bunkai')
    expect(serialized.toLowerCase()).not.toContain('upex-dojo')
    expect(serialized).not.toContain('ionevzckjyxtpmyenbxc')
  })
})
