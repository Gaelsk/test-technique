export interface ChatMessage {
  id: string
  userId: number
  username: string
  message: string
  timestamp: Date
  replyTo?: {
    id: string
    username: string
    message: string
  }
  reactions?: {
    emoji: string
    users: number[]
  }[]
}

export interface TypingUser {
  userId: number
  username: string
}

