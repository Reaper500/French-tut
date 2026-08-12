import "server-only";
import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL_NAME = process.env.GEMINI_MODEL || "gemini-flash-latest";

let cachedClient: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({ apiKey });
  }
  return cachedClient;
}

export interface ChatTurn {
  role: "user" | "model";
  text: string;
}

/** One-shot generation for Explain / Correct / Practice Generator. */
export async function generateText(params: {
  system: string;
  prompt: string;
  jsonSchema?: object;
}): Promise<string> {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL_NAME,
    contents: params.prompt,
    config: {
      systemInstruction: params.system,
      ...(params.jsonSchema
        ? { responseMimeType: "application/json", responseSchema: params.jsonSchema }
        : {}),
    },
  });
  return response.text ?? "";
}

/** Streamed generation for the AI tutor chat. */
export async function* generateTextStream(params: {
  system: string;
  history: ChatTurn[];
  prompt: string;
}): AsyncGenerator<string> {
  const ai = getClient();
  const contents = [
    ...params.history.map((turn) => ({ role: turn.role, parts: [{ text: turn.text }] })),
    { role: "user" as const, parts: [{ text: params.prompt }] },
  ];

  const stream = await ai.models.generateContentStream({
    model: GEMINI_MODEL_NAME,
    contents,
    config: { systemInstruction: params.system },
  });

  for await (const chunk of stream) {
    if (chunk.text) yield chunk.text;
  }
}
