"use client";

import { useChatStore } from "@/store/chatStore";
import { MessageSquarePlus, Search, Bot, Settings } from "lucide-react";

export default function Sidebar() {
  const clearMessages = useChatStore((state) => state.clearMessages);

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-zinc-800 bg-[#0B0F19]">
      {/* Logo */}
      <div className="border-b border-zinc-800 p-6">
        <h1 className="text-2xl font-bold text-white">
          DevMind AI
        </h1>
      </div>

      {/* New Chat */}
      <div className="p-4">
        <button
          onClick={clearMessages}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <MessageSquarePlus size={20} />
          New Chat
        </button>
      </div>

      {/* Search */}
      <div className="px-4">
        <div className="flex items-center rounded-xl bg-zinc-900 px-3 py-2">
          <Search size={18} className="text-zinc-400" />
          <input
            placeholder="Search chats..."
            className="ml-2 w-full bg-transparent text-white outline-none"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="mt-6 flex-1 overflow-y-auto px-4">
        <p className="mb-3 text-xs uppercase text-zinc-500">
          Recent Chats
        </p>

        {[
          "React Project",
          "Python Code",
          "Resume Builder",
          "AI Interview",
        ].map((chat) => (
          <button
            key={chat}
            className="mb-2 w-full rounded-lg bg-zinc-900 p-3 text-left text-white transition hover:bg-zinc-800"
          >
            {chat}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-zinc-800 p-4">
        <button className="mb-2 flex w-full items-center gap-2 rounded-lg p-3 text-white hover:bg-zinc-900">
          <Bot size={18} />
          Models
        </button>

        <button className="flex w-full items-center gap-2 rounded-lg p-3 text-white hover:bg-zinc-900">
          <Settings size={18} />
          Settings
        </button>
      </div>
    </aside>
  );
}