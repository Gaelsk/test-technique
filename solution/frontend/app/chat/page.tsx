"use client";

import { EnhancedChat } from "@/components/chat/EnhancedChat";
import { useState } from "react";

export default function ChatPage() {
  const [eventId] = useState("507f1f77bcf86cd799439011"); // Example event ID
  const [currentUserId] = useState(1001); // Example user ID
  const [currentUsername] = useState("John Doe"); // Example username

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto h-[calc(100vh-2rem)]">
        <EnhancedChat
          eventId={eventId}
          currentUserId={currentUserId}
          currentUsername={currentUsername}
          className="h-full"
        />
      </div>
    </div>
  );
}
