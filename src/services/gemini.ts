import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface ChatMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function generateAgentResponse(
  model: string = "gemini-3-flash-preview",
  prompt: string,
  systemInstruction?: string,
  history: ChatMessage[] = []
) {
  try {
    // If history is provided, we use it. Note: Gemini SDK expects 'model' role for assistant.
    const contents = history.length > 0 
      ? [...history, { role: "user", parts: [{ text: prompt }] }]
      : prompt;

    const response = await ai.models.generateContent({
      model,
      contents: contents as any,
      config: {
        systemInstruction,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
}
