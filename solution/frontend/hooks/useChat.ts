'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { Socket } from 'socket.io-client'
import { ChatMessage, TypingUser } from '@/types/chat'
import { useSocket } from './useSocket'

const EMOJI_REACTIONS = ['👍', '❤️', '😂', '🔥']

export function useChat(eventId: string) {
  const { socket, isConnected } = useSocket(eventId)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isUserScrollingRef = useRef(false)

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    if (!isUserScrollingRef.current && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  // Listen for new messages
  useEffect(() => {
    if (!socket) return

    const handleNewMessage = (data: ChatMessage) => {
      setMessages((prev) => [...prev, data])
      if (!isUserScrollingRef.current) {
        setUnreadCount(0)
      } else {
        setUnreadCount((prev) => prev + 1)
      }
    }

    socket.on('chat:message', handleNewMessage)

    return () => {
      socket.off('chat:message', handleNewMessage)
    }
  }, [socket])

  // Listen for typing indicators
  useEffect(() => {
    if (!socket) return

    const handleTyping = (data: TypingUser) => {
      setTypingUsers((prev) => {
        const filtered = prev.filter((u) => u.userId !== data.userId)
        return [...filtered, data]
      })

      // Remove typing indicator after 3 seconds
      setTimeout(() => {
        setTypingUsers((prev) => prev.filter((u) => u.userId !== data.userId))
      }, 3000)
    }

    socket.on('chat:typing', handleTyping)

    return () => {
      socket.off('chat:typing', handleTyping)
    }
  }, [socket])

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  // Send message
  const sendMessage = useCallback(
    (message: string, replyToId?: string) => {
      if (!socket || !message.trim()) return

      socket.emit('chat:message', {
        eventId,
        message: message.trim(),
        replyToId,
      })
    },
    [socket, eventId]
  )

  // Send typing indicator
  const sendTyping = useCallback(
    (username: string) => {
      if (!socket) return
      socket.emit('chat:typing', { eventId, username })
    },
    [socket, eventId]
  )

  // Add reaction to message
  const addReaction = useCallback(
    (messageId: string, emoji: string) => {
      if (!socket) return
      socket.emit('chat:reaction', { eventId, messageId, emoji })
    },
    [socket, eventId]
  )

  // Filter messages by search query
  const filteredMessages = useMemo(() => {
    if (!searchQuery.trim()) return messages

    const query = searchQuery.toLowerCase()
    return messages.filter(
      (msg) =>
        msg.message.toLowerCase().includes(query) ||
        msg.username.toLowerCase().includes(query)
    )
  }, [messages, searchQuery])

  // Handle scroll to detect user scrolling
  const handleScroll = useCallback(() => {
    if (!messagesEndRef.current) return

    const element = messagesEndRef.current
    const isAtBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight < 100

    isUserScrollingRef.current = !isAtBottom
    if (isAtBottom) {
      setUnreadCount(0)
    }
  }, [])

  return {
    messages: filteredMessages,
    typingUsers,
    unreadCount,
    searchQuery,
    setSearchQuery,
    sendMessage,
    sendTyping,
    addReaction,
    isConnected,
    messagesEndRef,
    handleScroll,
    emojiReactions: EMOJI_REACTIONS,
  }
}

