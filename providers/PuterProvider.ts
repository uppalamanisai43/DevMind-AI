import { puter } from "@heyputer/puter.js";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function askClaude(messages: ChatMessage[]) {
  const response = await puter.ai.chat(messages, {
    model: "claude-sonnet-5",
  });

  return response.message.content[0].text;
}