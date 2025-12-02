'use client'

import { TypingUser } from '@/types/chat'

interface TypingIndicatorProps {
  users: TypingUser[]
}

export function TypingIndicator({ users }: TypingIndicatorProps) {
  if (users.length === 0) return null

  const names = users.map((u) => u.username).join(', ')
  const text = users.length === 1 ? `${names} is typing...` : `${names} are typing...`

  return (
    <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 italic">
      {text}
      <span className="inline-block ml-1 animate-pulse">●</span>
    </div>
  )
}

