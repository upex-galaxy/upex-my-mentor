import {
  differenceInMinutes,
  addMinutes,
  addHours,
  format,
  formatDistanceToNow,
  isBefore,
  isAfter,
  parseISO,
} from 'date-fns'
import { formatInTimeZone } from 'date-fns-tz'
import { es } from 'date-fns/locale'

const JOIN_WINDOW_MINUTES_BEFORE = 15
const LINK_EXPIRES_HOURS_AFTER = 1

export function isWithinJoinWindow(
  sessionDate: Date | string,
  durationMinutes: number
): boolean {
  const now = new Date()
  const session = typeof sessionDate === 'string' ? parseISO(sessionDate) : sessionDate
  const windowStart = addMinutes(session, -JOIN_WINDOW_MINUTES_BEFORE)
  const sessionEnd = addMinutes(session, durationMinutes)
  const windowEnd = addHours(sessionEnd, LINK_EXPIRES_HOURS_AFTER)
  return isAfter(now, windowStart) && isBefore(now, windowEnd)
}

export function isSessionExpired(
  sessionDate: Date | string,
  durationMinutes: number
): boolean {
  const now = new Date()
  const session = typeof sessionDate === 'string' ? parseISO(sessionDate) : sessionDate
  const sessionEnd = addMinutes(session, durationMinutes)
  const expirationTime = addHours(sessionEnd, LINK_EXPIRES_HOURS_AFTER)
  return isAfter(now, expirationTime)
}

export function canJoinNow(sessionDate: Date | string): boolean {
  const now = new Date()
  const session = typeof sessionDate === 'string' ? parseISO(sessionDate) : sessionDate
  const windowStart = addMinutes(session, -JOIN_WINDOW_MINUTES_BEFORE)
  return isAfter(now, windowStart)
}

export function getTimeUntilJoinable(sessionDate: Date | string): string | null {
  const session = typeof sessionDate === 'string' ? parseISO(sessionDate) : sessionDate
  const windowStart = addMinutes(session, -JOIN_WINDOW_MINUTES_BEFORE)
  const now = new Date()

  if (isAfter(now, windowStart)) {
    return null
  }

  const minutesUntil = differenceInMinutes(windowStart, now)
  if (minutesUntil < 60) {
    return `en ${minutesUntil} minutos`
  }

  return formatDistanceToNow(windowStart, {
    addSuffix: true,
    locale: es,
  })
}

export function formatSessionDate(date: Date | string): string {
  const sessionDate = typeof date === 'string' ? parseISO(date) : date
  return format(sessionDate, "EEEE, d 'de' MMMM 'de' yyyy 'a las' HH:mm", {
    locale: es,
  })
}

export function formatSessionDateShort(date: Date | string): string {
  const sessionDate = typeof date === 'string' ? parseISO(date) : date
  return format(sessionDate, 'd MMM, HH:mm', { locale: es })
}

export function getRelativeSessionTime(date: Date | string): string {
  const sessionDate = typeof date === 'string' ? parseISO(date) : date
  return formatDistanceToNow(sessionDate, {
    addSuffix: true,
    locale: es,
  })
}

export function canCancelSession(sessionDate: Date | string): boolean {
  const now = new Date()
  const session = typeof sessionDate === 'string' ? parseISO(sessionDate) : sessionDate
  const hoursUntilSession = differenceInMinutes(session, now) / 60
  return hoursUntilSession >= 24
}

export function getHoursUntilSession(sessionDate: Date | string): number {
  const now = new Date()
  const session = typeof sessionDate === 'string' ? parseISO(sessionDate) : sessionDate
  return differenceInMinutes(session, now) / 60
}

export function formatSessionDateInTimezone(
  date: Date | string,
  timezone: string
): string {
  const sessionDate = typeof date === 'string' ? parseISO(date) : date
  try {
    return formatInTimeZone(
      sessionDate,
      timezone,
      "EEEE, d 'de' MMMM 'de' yyyy 'a las' HH:mm",
      { locale: es }
    )
  } catch {
    return format(sessionDate, "EEEE, d 'de' MMMM 'de' yyyy 'a las' HH:mm", {
      locale: es,
    })
  }
}

export function formatSessionDateShortInTimezone(
  date: Date | string,
  timezone: string
): string {
  const sessionDate = typeof date === 'string' ? parseISO(date) : date
  try {
    return formatInTimeZone(sessionDate, timezone, 'd MMM, HH:mm', { locale: es })
  } catch {
    return format(sessionDate, 'd MMM, HH:mm', { locale: es })
  }
}
