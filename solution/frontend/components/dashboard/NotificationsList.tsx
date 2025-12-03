"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date | string;
  read?: boolean;
}

interface NotificationsListProps {
  notifications: Notification[];
  onMarkAsRead?: (id: string) => void;
  className?: string;
}

export function NotificationsList({
  notifications,
  onMarkAsRead,
  className,
}: NotificationsListProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "warning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "error":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
    }
  };

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 ${className}`}
    >
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Notifications récentes
      </h3>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            Aucune notification
          </p>
        ) : (
          notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg border ${
                notification.read
                  ? "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50"
                  : "border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(
                        notification.type
                      )}`}
                    >
                      {notification.type === "success"
                        ? "succès"
                        : notification.type === "warning"
                        ? "avertissement"
                        : notification.type === "error"
                        ? "erreur"
                        : "info"}
                    </span>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                  <h4 className="font-medium text-gray-900 dark:text-gray-100">
                    {notification.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                    {format(new Date(notification.timestamp), "MMM dd, HH:mm")}
                  </p>
                </div>
                {!notification.read && onMarkAsRead && (
                  <button
                    onClick={() => onMarkAsRead(notification.id)}
                    className="ml-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Marquer comme lu
                  </button>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
