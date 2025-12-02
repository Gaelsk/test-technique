'use client'

import { ChatMessage as ChatMessageType } from '@/types/chat'
import { format } from 'date-fns'
import { EmojiPicker } from './EmojiPicker'
import { motion } from 'framer-motion'

interface ChatMessageProps {
  message: ChatMessageType
  onReaction: (messageId: string, emoji: string) => void
  emojiReactions: string[]
}

export function ChatMessage({ message, onReaction, emojiReactions }: ChatMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
    >
      {message.replyTo && (
        <div className="ml-4 pl-4 border-l-2 border-gray-300 dark:border-gray-600 mb-1 text-sm text-gray-500 dark:text-gray-400">
          <div className="font-semibold">{message.replyTo.username}</div>
          <div className="truncate">{message.replyTo.message}</div>
        </div>
      )}

      <div className="flex items-start gap-2">
        <div className="flex-1">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {message.username}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {format(new Date(message.timestamp), 'HH:mm')}
            </span>
          </div>
          <p className="text-gray-700 dark:text-gray-300 mt-1">{message.message}</p>

          {message.reactions && message.reactions.length > 0 && (
            <div className="flex gap-1 mt-2 flex-wrap">
              {message.reactions.map((reaction, idx) => (
                <button
                  key={idx}
                  className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  onClick={() => onReaction(message.id, reaction.emoji)}
                >
                  {reaction.emoji} {reaction.users.length}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <EmojiPicker
            emojis={emojiReactions}
            onSelect={(emoji) => onReaction(message.id, emoji)}
          />
        </div>
      </div>
    </motion.div>
  )
}

