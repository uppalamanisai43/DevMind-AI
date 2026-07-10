"use client";

import { useModelStore } from "@/store/modelStore";

const models = [
  { id: "claude", name: "Claude Sonnet 5" },
  { id: "gpt", name: "GPT-5.5" },
  { id: "gemini", name: "Gemini 2.5 Pro" },
  { id: "deepseek", name: "DeepSeek" },
  { id: "qwen", name: "Qwen" },
];

export default function ModelSelector() {
  const { currentModel, setModel } = useModelStore();

  return (
    <select
      value={currentModel}
      onChange={(e) => setModel(e.target.value)}
      className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-white"
    >
      {models.map((model) => (
        <option key={model.id} value={model.id}>
          {model.name}
        </option>
      ))}
    </select>
  );
}