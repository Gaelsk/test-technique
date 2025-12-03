'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { Socket } from 'socket.io-client'
import { useSocket } from './useSocket'
import { Notification, NotificationGroup } from '@/types/notifications'

const STORAGE_KEY = 'notifications'
const MAX_NOTIFICATIONS = 100

export function useNotifications(userId?: number) {
  const { socket, isConnected } = useSocket()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  // Load notifications from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setNotifications(parsed)
        setUnreadCount(parsed.filter((n: Notification) => !n.read).length)
      }
    } catch (error) {
      console.error('Failed to load notifications from storage:', error)
    }
  }, [])

  // Save notifications to localStorage
  const saveToStorage = useCallback((notifs: Notification[]) => {
    if (typeof window === 'undefined') return

    try {
      // Keep only the last MAX_NOTIFICATIONS
      const toStore = notifs.slice(-MAX_NOTIFICATIONS)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore))
    } catch (error) {
      console.error('Failed to save notifications to storage:', error)
    }
  }, [])

  // Listen for new notifications
  useEffect(() => {
    if (!socket) return

    const handleNotification = (notification: Notification) => {
      setNotifications((prev) => {
        const updated = [...prev, { ...notification, read: false }]
        saveToStorage(updated)
        return updated
      })
      setUnreadCount((prev) => prev + 1)

      // Play sound for important notifications
      if (notification.type === 'new-order' || notification.type === 'low-stock') {
        playNotificationSound()
      }
    }

    socket.on('notification', handleNotification)

    // Join seller room if userId is provided
    if (userId) {
      socket.emit('join:seller', userId)
    }

    return () => {
      socket.off('notification', handleNotification)
      if (userId) {
        socket.emit('leave:seller', userId)
      }
    }
  }, [socket, userId, saveToStorage])

  // Mark notification as read
  const markAsRead = useCallback(
    (notificationId: string) => {
      setNotifications((prev) => {
        const updated = prev.map((n) =>
          n.id === notificationId ? { ...n, read: true } : n
        )
        saveToStorage(updated)
        return updated
      })
      setUnreadCount((prev) => Math.max(0, prev - 1))

      // Notify server
      if (socket) {
        socket.emit('notification:read', notificationId)
      }
    },
    [socket, saveToStorage]
  )

  // Mark all as read
  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => {
      const updated = prev.map((n) => ({ ...n, read: true }))
      saveToStorage(updated)
      return updated
    })
    setUnreadCount(0)
  }, [saveToStorage])

  // Clear all notifications
  const clearAll = useCallback(() => {
    setNotifications([])
    setUnreadCount(0)
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  // Group notifications by type
  const groupedNotifications = useMemo(() => {
    const groups: Map<string, NotificationGroup> = new Map()

    notifications.forEach((notification) => {
      const key = notification.type
      if (!groups.has(key)) {
        groups.set(key, {
          type: notification.type,
          notifications: [],
          count: 0,
        })
      }

      const group = groups.get(key)!
      group.notifications.push(notification)
      group.count++
    })

    return Array.from(groups.values()).sort(
      (a, b) =>
        new Date(b.notifications[0].timestamp).getTime() -
        new Date(a.notifications[0].timestamp).getTime()
    )
  }, [notifications])

  return {
    notifications,
    unreadCount,
    groupedNotifications,
    markAsRead,
    markAllAsRead,
    clearAll,
    isConnected,
  }
}

// Play notification sound
function playNotificationSound() {
  if (typeof window === 'undefined') return

  try {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZURAJR6Tg8sBtJAUwgM/z1IU4CBxsvO3mnlEQCEij4fG+bSEFMIfR89OCMwYebsDv45lREAlHpODywG0kBTCAz/PUhTgIHGy87eaeURAISKPh8b5tIQUwh9Hz04IzBh5uwO/jmVEQCUek4PLAbSQFMIDP89SFOAgcbLzt5p5REAhIo+Hxvm0hBTCH0fPTgjMGHm7A7+OZURA=')
    audio.volume = 0.3
    audio.play().catch(() => {
      // Ignore audio play errors
    })
  } catch {
    // Ignore audio errors
  }
}

