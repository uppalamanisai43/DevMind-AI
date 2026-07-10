"use client";

import ModelSelector from "@/components/models/ModelSelector";
import { Bot } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

export default function ChatWindow() {
  const messages = useChatStore((state) => state.messages);

  return (
    <div className="flex flex-1 flex-col bg-[#09090B]">
      {/* Header */}
      <header className="flex h-16 items-center justify-between border-b border-zinc-800 px-6">
        <ModelSelector />

        <div className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-300">
          DevMind AI
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-blue-600">
              <Bot size={40} className="text-white" />
            </div>

            <h1 className="mb-3 text-4xl font-bold text-white">
              How can I help you today?
            </h1>

            <p className="text-zinc-400">
              Ask coding questions, generate apps, debug code, or chat with AI.
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl space-y-6">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
              />
            ))}
          </div>
        )}
      </div>

      {/* Chat Input */}
      <ChatInput />
    </div>
  );
}