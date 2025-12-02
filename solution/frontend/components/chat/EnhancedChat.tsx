"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { useChat } from "@/hooks/useChat";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface EnhancedChatProps {
  eventId: string;
  currentUserId: number;
  currentUsername: string;
  className?: string;
}

export function EnhancedChat({
  eventId,
  currentUserId,
  currentUsername,
  className,
}: EnhancedChatProps) {
  const {
    messages,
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
    emojiReactions,
  } = useChat(eventId);

  const [replyTo, setReplyTo] = useState<{
    id: string;
    username: string;
    message: string;
  } | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Initialize and sync dark mode
  useEffect(() => {
    // Check initial state
    const isDark = document.documentElement.classList.contains("dark");
    setDarkMode(isDark);

    // Watch for changes to the class
    const observer = new MutationObserver(() => {
      const isDarkNow = document.documentElement.classList.contains("dark");
      setDarkMode(isDarkNow);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    if (newDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    setDarkMode(newDarkMode);
  };

  // Handle scroll to show unread badge
  const onScroll = useCallback(() => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } =
        messagesContainerRef.current;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 100;
      setIsScrolled(!isAtBottom);
      handleScroll();
    }
  }, [handleScroll]);

  // Scroll to bottom when clicking unread badge
  const scrollToBottom = useCallback(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
      setIsScrolled(false);
    }
  }, []);

  // Filtered messages for search
  const filteredMessages = useMemo(() => {
    if (!searchQuery.trim()) return messages;
    const query = searchQuery.toLowerCase();
    return messages.filter(
      (msg) =>
        msg.message.toLowerCase().includes(query) ||
        msg.username.toLowerCase().includes(query)
    );
  }, [messages, searchQuery]);

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "w-3 h-3 rounded-full",
              isConnected ? "bg-green-500" : "bg-red-500"
            )}
          />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Live Chat
          </h2>
          {unreadCount > 0 && (
            <span className="px-2 py-1 text-xs font-semibold text-white bg-blue-600 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Search */}
          <input
            type="text"
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
          />

          {/* Dark mode toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>

      {/* Messages container */}
      <div
        ref={messagesContainerRef}
        onScroll={onScroll}
        className="flex-1 overflow-y-auto p-4 space-y-2"
      >
        {filteredMessages.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-8">
            {searchQuery
              ? "No messages found"
              : "No messages yet. Start the conversation!"}
          </div>
        ) : (
          filteredMessages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              onReaction={addReaction}
              emojiReactions={emojiReactions}
            />
          ))
        )}

        <TypingIndicator users={typingUsers} />
        <div ref={messagesEndRef} />
      </div>

      {/* Unread badge */}
      {isScrolled && unreadCount > 0 && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={scrollToBottom}
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          {unreadCount} new message{unreadCount > 1 ? "s" : ""}
        </motion.button>
      )}

      {/* Input */}
      <ChatInput
        onSendMessage={sendMessage}
        onTyping={sendTyping}
        replyTo={replyTo || undefined}
        onCancelReply={() => setReplyTo(null)}
        currentUsername={currentUsername}
      />
    </div>
  );
}
