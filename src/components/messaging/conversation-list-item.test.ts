import { describe, expect, test } from 'bun:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { format } from 'date-fns';
import type { ConversationWithDetails } from '@/types';
import {
  ConversationListItem,
  formatConversationDateFallback,
  formatConversationTime,
} from './conversation-list-item';

function createConversation(
  overrides: Partial<ConversationWithDetails> = {},
): ConversationWithDetails {
  return {
    id: 'conv-1',
    participant_1_id: 'user-1',
    participant_2_id: 'user-2',
    created_at: '2026-12-01T10:00:00.000Z',
    updated_at: '2026-12-15T01:30:00.000Z',
    unread_count: 0,
    other_participant: {
      id: 'user-2',
      name: 'Ada Lovelace',
      photo_url: null,
      role: 'mentor',
    },
    last_message: {
      content: 'Hola, nos vemos en la sesión',
      created_at: '2026-12-15T01:30:00.000Z',
      is_read: true,
      sender_id: 'user-2',
    },
    ...overrides,
  };
}

describe('ConversationListItem timestamp hydration safety', () => {
  test('renders deterministic initial markup independent of Date.now() and timezone', () => {
    const conversation = createConversation();
    const originalDateNow = Date.now;
    const originalTz = process.env.TZ;

    try {
      process.env.TZ = 'UTC';
      Date.now = () => Date.parse('2026-12-15T02:00:00.000Z');
      const utcTodayHtml = renderToStaticMarkup(
        createElement(ConversationListItem, { conversation }),
      );

      process.env.TZ = 'America/Argentina/Buenos_Aires';
      Date.now = () => Date.parse('2026-12-16T18:00:00.000Z');
      const argentinaYesterdayHtml = renderToStaticMarkup(
        createElement(ConversationListItem, { conversation }),
      );

      process.env.TZ = 'Asia/Tokyo';
      Date.now = () => Date.parse('2026-12-18T12:00:00.000Z');
      const tokyoWeekHtml = renderToStaticMarkup(
        createElement(ConversationListItem, { conversation }),
      );

      expect(utcTodayHtml).toBe(argentinaYesterdayHtml);
      expect(utcTodayHtml).toBe(tokyoWeekHtml);
      expect(utcTodayHtml).toContain('data-testid="conversation_timestamp"');
      expect(utcTodayHtml).toContain('>15/12/2026</span>');
    } finally {
      Date.now = originalDateNow;
      if (originalTz === undefined) {
        delete process.env.TZ;
      } else {
        process.env.TZ = originalTz;
      }
    }
  });

  test('formatConversationDateFallback formats UTC date deterministically and handles invalid input', () => {
    expect(formatConversationDateFallback('2026-12-15T01:30:00.000Z')).toBe('15/12/2026');
    expect(formatConversationDateFallback('2026-01-05T23:59:59.000Z')).toBe('05/01/2026');
    expect(formatConversationDateFallback(null)).toBe('');
    expect(formatConversationDateFallback(undefined)).toBe('');
    expect(formatConversationDateFallback('invalid-date')).toBe('');
  });

  test('formatConversationTime preserves today, yesterday, within-a-week, and older formats', () => {
    const now = new Date(2026, 11, 15, 15, 0, 0);
    const todayIso = new Date(2026, 11, 15, 12, 30, 0).toISOString();
    const yesterdayIso = new Date(2026, 11, 14, 12, 30, 0).toISOString();
    const threeDaysAgoIso = new Date(2026, 11, 12, 15, 0, 0).toISOString();
    const olderIso = new Date(2026, 10, 20, 15, 0, 0).toISOString();

    expect(formatConversationTime(todayIso, now)).toBe(format(new Date(todayIso), 'HH:mm'));
    expect(formatConversationTime(yesterdayIso, now)).toBe('Ayer');
    expect(formatConversationTime(threeDaysAgoIso, now)).toBe('3 días');
    expect(formatConversationTime(olderIso, now)).toBe(format(new Date(olderIso), 'dd/MM/yyyy'));
    expect(formatConversationTime(null, now)).toBe('');
    expect(formatConversationTime('not-a-date', now)).toBe('');
  });
});
