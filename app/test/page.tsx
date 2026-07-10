"use client";

import { useState } from "react";
import { askClaude } from "@/providers/PuterProvider";

export default function TestPage() {
  const [answer, setAnswer] = useState("");

  const testAI = async () => {
    try {
      const response = await askClaude("Say Hello from Claude");
      setAnswer(response);
    } catch (error) {
      console.error(error);
      setAnswer("Error: " + String(error));
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <button
        onClick={testAI}
        className="rounded-lg bg-blue-600 px-6 py-3"
      >
        Test Claude
      </button>

      <div className="max-w-3xl whitespace-pre-wrap rounded-lg bg-zinc-900 p-6">
        {answer}
      </div>
    </div>
  );
}