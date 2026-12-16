import { format } from 'date-fns'
import { formatInTimeZone, toZonedTime, fromZonedTime } from 'date-fns-tz'
import { es } from 'date-fns/locale'

export function detectUserTimezone(): string {
  try {
    const timezone = new Intl.DateTimeFormat().resolvedOptions().timeZone
    return timezone || 'UTC'
  } catch {
    return 'UTC'
  }
}

export function formatInTimezone(
  date: Date | string,
  timezone: string,
  formatStr: string
): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return formatInTimeZone(dateObj, timezone, formatStr, { locale: es })
  } catch {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return format(dateObj, formatStr, { locale: es })
  }
}

export function getTimezoneAbbreviation(
  timezone: string,
  date: Date = new Date()
): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      timeZoneName: 'short',
    })
    const parts = formatter.formatToParts(date)
    const tzPart = parts.find((part) => part.type === 'timeZoneName')
    return tzPart?.value || timezone
  } catch {
    return timezone
  }
}

export function getTimezoneOffset(
  timezone: string,
  date: Date = new Date()
): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      timeZoneName: 'longOffset',
    })
    const parts = formatter.formatToParts(date)
    const tzPart = parts.find((part) => part.type === 'timeZoneName')
    const offset = tzPart?.value || 'UTC'
    return offset
      .replace('GMT', 'UTC')
      .replace(':00', '')
      .replace(/([+-])0/, '$1')
  } catch {
    return 'UTC'
  }
}

export function getTimezoneDisplayName(timezone: string): string {
  try {
    const formatter = new Intl.DateTimeFormat('es', {
      timeZone: timezone,
      timeZoneName: 'long',
    })
    const parts = formatter.formatToParts(new Date())
    const tzPart = parts.find((part) => part.type === 'timeZoneName')
    return tzPart?.value || timezone
  } catch {
    return timezone
  }
}

export function convertBetweenTimezones(
  date: Date | string,
  fromTz: string,
  toTz: string
): Date {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    const utcDate = fromZonedTime(dateObj, fromTz)
    return toZonedTime(utcDate, toTz)
  } catch {
    return typeof date === 'string' ? new Date(date) : date
  }
}

export function formatDualTimezone(
  date: Date | string,
  userTimezone: string,
  mentorTimezone: string,
  formatStr: string = 'h:mm a'
): { userTime: string; mentorTime: string; userTz: string; mentorTz: string } {
  const userTime = formatInTimezone(date, userTimezone, formatStr)
  const mentorTime = formatInTimezone(date, mentorTimezone, formatStr)
  const userTz = getTimezoneAbbreviation(userTimezone)
  const mentorTz = getTimezoneAbbreviation(mentorTimezone)

  return {
    userTime,
    mentorTime,
    userTz,
    mentorTz,
  }
}

export function isValidTimezone(timezone: string): boolean {
  try {
    new Intl.DateTimeFormat(undefined, { timeZone: timezone })
    return true
  } catch {
    return false
  }
}
