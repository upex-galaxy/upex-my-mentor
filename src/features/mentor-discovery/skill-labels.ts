export interface SkillOption {
  label: string
  value: string
}

const CANONICAL_SKILL_ALIASES: Record<string, string> = {
  'aws': 'AWS',
  'qa': 'QA',
  'sql': 'SQL',
  'ui/ux': 'UI/UX',
  'ci/cd': 'CI/CD',
  'api': 'API',
  'apis': 'APIs',
  'typescript': 'TypeScript',
  'javascript': 'JavaScript',
  'node.js': 'Node.js',
  'nodejs': 'Node.js',
  'next.js': 'Next.js',
  'nextjs': 'Next.js',
  'react': 'React',
  'python': 'Python',
  'devops': 'DevOps',
  'graphql': 'GraphQL',
  'postgresql': 'PostgreSQL',
  'mongodb': 'MongoDB',
  'docker': 'Docker',
  'kubernetes': 'Kubernetes',
  'playwright': 'Playwright',
  'cypress': 'Cypress',
  'selenium': 'Selenium',
}

const RAW_TEST_TAG_PATTERN = /^(zz[\w-]{4,}|test[-_ ]?skill|e2e[-_ ]?tag)/i

export function formatSkillLabel(raw: string): string {
  const trimmed = raw.trim()
  const lower = trimmed.toLowerCase()
  return CANONICAL_SKILL_ALIASES[lower] ?? trimmed
}

export function normalizeSkillOptions(rawSkills: string[]): SkillOption[] {
  const seen = new Map<string, SkillOption>()

  for (const raw of rawSkills) {
    const trimmed = raw.trim()
    if (!trimmed || RAW_TEST_TAG_PATTERN.test(trimmed)) {
      continue
    }

    const key = trimmed.toLowerCase()
    const label = formatSkillLabel(trimmed)
    const existing = seen.get(key)

    if (!existing) {
      seen.set(key, { label, value: trimmed })
    } else if (trimmed === label && existing.value !== label) {
      seen.set(key, { label, value: trimmed })
    }
  }

  return Array.from(seen.values()).sort((a, b) => a.label.localeCompare(b.label, 'es'))
}
