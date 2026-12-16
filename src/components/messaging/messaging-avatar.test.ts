import { beforeEach, describe, expect, mock, test } from 'bun:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { ConversationParticipant, ConversationWithDetails } from '@/types'

interface CapturedImageProps {
  src: string
  alt: string
  unoptimized?: boolean
}

const capturedImages: CapturedImageProps[] = []

mock.module('next/image', () => ({
  default: (props: CapturedImageProps) => {
    capturedImages.push({
      src: props.src,
      alt: props.alt,
      unoptimized: props.unoptimized,
    })
    return React.createElement('img', {
      src: props.src,
      alt: props.alt,
      'data-unoptimized': String(Boolean(props.unoptimized)),
    })
  },
}))

mock.module('next/link', () => ({
  default: ({ href, children, ...rest }: { href: string; children?: React.ReactNode }) =>
    React.createElement('a', { href, ...rest }, children),
}))

mock.module('@/contexts/notification-context', () => ({
  useNotification: () => ({
    setActiveConversation: () => {},
    refreshUnreadCount: async () => {},
    unreadCount: 0,
    conversationsRefreshKey: 0,
  }),
}))

mock.module('@/lib/actions/messaging', () => ({
  getConversationMessages: async () => ({ messages: [] }),
  markConversationAsRead: async () => ({ success: true }),
  sendReplyToConversation: async () => ({ success: true, messageId: 'msg-1' }),
  getConversations: async () => [],
}))

mock.module('@/components/ui/dialog', () => ({
  Dialog: ({ open, children }: { open: boolean; children?: React.ReactNode }) =>
    open ? React.createElement('div', { 'data-testid': 'mock_dialog' }, children) : null,
  DialogContent: ({ children }: { children?: React.ReactNode }) =>
    React.createElement('div', null, children),
  DialogHeader: ({ children }: { children?: React.ReactNode }) =>
    React.createElement('div', null, children),
  DialogTitle: ({ children }: { children?: React.ReactNode }) =>
    React.createElement('h2', null, children),
}))

const { ConversationListItem } = await import('./conversation-list-item')
const { ConversationThread } = await import('./conversation-thread')
const { QuickReplyModal } = await import('./quick-reply-modal')
const { RecentMessagesWidget } = await import('./recent-messages-widget')

const DICEBEAR_AVATAR = 'https://api.dicebear.com/7.x/avataaars/svg?seed=mentor-test'
const RASTER_AVATAR = 'https://example.supabase.co/storage/v1/object/public/avatars/mentor.png'

function createParticipant(photoUrl: string | null): ConversationParticipant {
  return {
    id: 'mentor-1',
    name: 'Ana Mentor',
    photo_url: photoUrl,
    role: 'mentor',
  }
}

function createConversation(photoUrl: string | null): ConversationWithDetails {
  return {
    id: 'conv-1',
    participant_1_id: 'student-1',
    participant_2_id: 'mentor-1',
    created_at: '2026-01-10T10:00:00.000Z',
    updated_at: '2026-01-10T12:00:00.000Z',
    other_participant: createParticipant(photoUrl),
    last_message: {
      id: 'msg-1',
      content: 'Hola, nos vemos en la sesión',
      sender_id: 'mentor-1',
      created_at: '2026-01-10T12:00:00.000Z',
      is_read: false,
    },
    unread_count: 1,
  }
}

describe('messaging avatar next/image unoptimized behavior', () => {
  beforeEach(() => {
    capturedImages.length = 0
  })

  test('ConversationListItem passes unoptimized=true for DiceBear and false for raster URLs', () => {
    renderToStaticMarkup(
      React.createElement(ConversationListItem, {
        conversation: createConversation(DICEBEAR_AVATAR),
      })
    )
    renderToStaticMarkup(
      React.createElement(ConversationListItem, {
        conversation: createConversation(RASTER_AVATAR),
      })
    )

    expect(capturedImages).toEqual([
      { src: DICEBEAR_AVATAR, alt: 'Ana Mentor', unoptimized: true },
      { src: RASTER_AVATAR, alt: 'Ana Mentor', unoptimized: false },
    ])
  })

  test('ConversationThread passes unoptimized=true for DiceBear and false for raster URLs', () => {
    renderToStaticMarkup(
      React.createElement(ConversationThread, {
        conversationId: 'conv-1',
        initialMessages: [],
        currentUserId: 'student-1',
        otherParticipant: createParticipant(DICEBEAR_AVATAR),
      })
    )
    renderToStaticMarkup(
      React.createElement(ConversationThread, {
        conversationId: 'conv-1',
        initialMessages: [],
        currentUserId: 'student-1',
        otherParticipant: createParticipant(RASTER_AVATAR),
      })
    )

    expect(capturedImages).toEqual([
      { src: DICEBEAR_AVATAR, alt: 'Ana Mentor', unoptimized: true },
      { src: RASTER_AVATAR, alt: 'Ana Mentor', unoptimized: false },
    ])
  })

  test('QuickReplyModal passes unoptimized=true for DiceBear and false for raster URLs', () => {
    renderToStaticMarkup(
      React.createElement(QuickReplyModal, {
        conversationId: 'conv-1',
        open: true,
        onOpenChange: () => {},
        otherParticipant: createParticipant(DICEBEAR_AVATAR),
        currentUserId: 'student-1',
      })
    )
    renderToStaticMarkup(
      React.createElement(QuickReplyModal, {
        conversationId: 'conv-1',
        open: true,
        onOpenChange: () => {},
        otherParticipant: createParticipant(RASTER_AVATAR),
        currentUserId: 'student-1',
      })
    )

    expect(capturedImages).toEqual([
      { src: DICEBEAR_AVATAR, alt: 'Ana Mentor', unoptimized: true },
      { src: RASTER_AVATAR, alt: 'Ana Mentor', unoptimized: false },
    ])
  })

  test('RecentMessagesWidget passes unoptimized=true for DiceBear and false for raster URLs', () => {
    renderToStaticMarkup(
      React.createElement(RecentMessagesWidget, {
        userId: 'student-1',
        userRole: 'student',
        initialConversations: [
          createConversation(DICEBEAR_AVATAR),
          {
            ...createConversation(RASTER_AVATAR),
            id: 'conv-2',
          },
        ],
      })
    )

    expect(capturedImages).toEqual([
      { src: DICEBEAR_AVATAR, alt: 'Ana Mentor', unoptimized: true },
      { src: RASTER_AVATAR, alt: 'Ana Mentor', unoptimized: false },
    ])
  })
})
