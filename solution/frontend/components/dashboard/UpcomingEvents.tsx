"use client";

import { format } from "date-fns";
import { motion } from "framer-motion";
import Link from "next/link";

interface Event {
  id: string;
  title: string;
  startTime: Date | string;
  status: "scheduled" | "live" | "ended";
  viewerCount?: number;
}

interface UpcomingEventsProps {
  events: Event[];
  className?: string;
}

export function UpcomingEvents({ events, className }: UpcomingEventsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "scheduled":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      case "ended":
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400";
    }
  };

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Événements à venir
        </h3>
        <Link
          href="/events"
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          Voir tout
        </Link>
      </div>

      <div className="space-y-3">
        {events.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            Aucun événement à venir
          </p>
        ) : (
          events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-gray-100">
                  {event.title}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {format(new Date(event.startTime), "MMM dd, yyyy • HH:mm")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {event.viewerCount !== undefined && (
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    👁️ {event.viewerCount}
                  </span>
                )}
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    event.status
                  )}`}
                >
                  {event.status === "live"
                    ? "en direct"
                    : event.status === "scheduled"
                    ? "programmé"
                    : "terminé"}
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
