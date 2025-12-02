'use client'

import { useState, useRef, KeyboardEvent } from 'react'
import { motion } from 'framer-motion'

interface ChatInputProps {
  onSendMessage: (message: string, replyToId?: string) => void
  onTyping: (username: string) => void
  replyTo?: {
    id: string
    username: string
    message: string
  }
  onCancelReply: () => void
  currentUsername: string
}

export function ChatInput({
  onSendMessage,
  onTyping,
  replyTo,
  onCancelReply,
  currentUsername,
}: ChatInputProps) {
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout>()

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message, replyTo?.id)
      setMessage('')
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }
  }

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleChange = (value: string) => {
    setMessage(value)

    // Send typing indicator
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    onTyping(currentUsername)

    typingTimeoutRef.current = setTimeout(() => {
      // Typing indicator will auto-remove after 3 seconds
    }, 3000)
  }

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 p-4">
      {replyTo && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-between"
        >
          <div className="flex-1">
            <div className="text-sm font-semibold text-blue-900 dark:text-blue-100">
              Replying to {replyTo.username}
            </div>
            <div className="text-sm text-blue-700 dark:text-blue-300 truncate">
              {replyTo.message}
            </div>
          </div>
          <button
            onClick={onCancelReply}
            className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
            aria-label="Cancel reply"
          >
            ✕
          </button>
        </motion.div>
      )}

      <div className="flex gap-2">
        <textarea
          ref={inputRef}
          value={message}
          onChange={(e) => handleChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message... (Press Enter to send, Shift+Enter for new line)"
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white resize-none"
          rows={1}
          style={{ minHeight: '44px', maxHeight: '120px' }}
        />
        <button
          onClick={handleSend}
          disabled={!message.trim()}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  )
}

