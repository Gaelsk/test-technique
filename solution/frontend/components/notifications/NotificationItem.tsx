'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { Notification } from '@/types/notifications'
import { cn } from '@/lib/utils'

interface NotificationItemProps {
  notification: Notification
  onMarkAsRead: (id: string) => void
}

const getTypeIcon = (type: Notification['type']) => {
  switch (type) {
    case 'new-order':
      return '🛒'
    case 'product-featured':
      return '⭐'
    case 'viewer-joined':
      return '👁️'
    case 'low-stock':
      return '⚠️'
    default:
      return '🔔'
  }
}

const getTypeColor = (type: Notification['type']) => {
  switch (type) {
    case 'new-order':
      return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    case 'product-featured':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
    case 'viewer-joined':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
    case 'low-stock':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
  }
}

export const NotificationItem = memo(function NotificationItem({
  notification,
  onMarkAsRead,
}: NotificationItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        'p-4 rounded-lg border transition-colors cursor-pointer',
        notification.read
          ? 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50'
          : 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20',
        'hover:bg-gray-100 dark:hover:bg-gray-800/50'
      )}
      onClick={() => !notification.read && onMarkAsRead(notification.id)}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 text-2xl">{getTypeIcon(notification.type)}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'px-2 py-1 text-xs font-semibold rounded-full',
                  getTypeColor(notification.type)
                )}
              >
                {notification.type === 'new-order'
                  ? 'Nouvelle commande'
                  : notification.type === 'product-featured'
                  ? 'Produit mis en avant'
                  : notification.type === 'viewer-joined'
                  ? 'Nouveau spectateur'
                  : 'Stock faible'}
              </span>
              {!notification.read && (
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
              )}
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {format(new Date(notification.timestamp), 'HH:mm')}
            </span>
          </div>
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
            {notification.title}
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">{notification.message}</p>
        </div>
      </div>
    </motion.div>
  )
})

