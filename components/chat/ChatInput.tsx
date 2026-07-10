"use client";
import { askAI } from "@/lib/AIEngine";
import { useModelStore } from "@/store/modelStore";
import { useState } from "react";
import { useChatStore } from "@/store/chatStore";

export default function ChatInput() {
  const [text, setText] = useState("");
  const { messages, addMessage } = useChatStore();
  const currentModel = useModelStore((state) => state.currentModel);

  const sendMessage = async () => {
  if (!text.trim()) return;

  const userMessage = text;

  addMessage({
    id: Date.now(),
    role: "user",
    content: userMessage,
  });

  setText("");

  try {
    const conversation = [
  ...messages.map((msg) => ({
    role: msg.role,
    content: msg.content,
  })),
  {
    role: "user" as const,
    content: userMessage,
  },
];
console.log("Conversation:", conversation);

const reply = await askAI(currentModel, conversation);
    addMessage({
      id: Date.now() + 1,
      role: "assistant",
      content: reply,
    });
  } catch (error) {
    addMessage({
      id: Date.now() + 1,
      role: "assistant",
      content: "Error talking to Claude.",
    });

    console.error(error);
  }
};

  return (
    <div className="border-t border-zinc-800 p-6">
      <div className="mx-auto flex max-w-4xl items-center rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Message DevMind AI..."
          className="flex-1 bg-transparent text-white outline-none"
        />

        <button
          onClick={sendMessage}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}