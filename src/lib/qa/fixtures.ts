export type QaRole = 'student' | 'mentor'

export interface QaFixtureCredentials {
  role: QaRole
  email: string
  password: string
}

export function getQaFixtureCredentials(role: QaRole): QaFixtureCredentials | null {
  if (role === 'student') {
    const email = process.env.QA_STUDENT_EMAIL?.trim()
    const password = process.env.QA_STUDENT_PASSWORD
    if (!email || !password) return null
    return { role, email, password }
  }

  const email = process.env.QA_MENTOR_EMAIL?.trim()
  const password = process.env.QA_MENTOR_PASSWORD
  if (!email || !password) return null
  return { role, email, password }
}
