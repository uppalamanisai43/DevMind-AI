import { askClaude } from "@/providers/PuterProvider";

export interface AIMessage {
  role: "user" | "assistant";
  content: string;
}

export async function askAI(
  model: string,
  messages: AIMessage[]
): Promise<string> {
  switch (model) {
    case "claude":
      return await askClaude(messages);

    default:
      return await askClaude(messages);
  }
}