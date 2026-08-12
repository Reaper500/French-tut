import { fetchMutation, fetchQuery } from "convex/nextjs";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";
import { guardAiRoute } from "@/lib/ai/routeGuard";
import { generateTextStream, type ChatTurn } from "@/lib/ai/gemini";
import { buildTutorSystemPrompt } from "@/lib/ai/prompts";
import { tutorRequestSchema } from "@/lib/validation/ai";

export async function POST(req: Request) {
  const body = tutorRequestSchema.safeParse(await req.json());
  if (!body.success) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const guard = await guardAiRoute("tutor", body.data.lessonId);
  if (!guard.ok) return guard.response;

  const lessonId = body.data.lessonId as Id<"lessons">;
  const conversationId = await fetchMutation(
    api.ai.conversations.getOrCreateConversation,
    { lessonId },
    { token: guard.token },
  );

  const priorMessages = await fetchQuery(
    api.ai.messages.listMessages,
    { conversationId },
    { token: guard.token },
  );
  const history: ChatTurn[] = priorMessages.map((m) => ({
    role: m.role === "user" ? "user" : "model",
    text: m.content,
  }));

  await fetchMutation(
    api.ai.messages.appendMessage,
    { conversationId, role: "user", content: body.data.message },
    { token: guard.token },
  );

  const system = buildTutorSystemPrompt(guard.context);
  const encoder = new TextEncoder();
  let fullReply = "";

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of generateTextStream({ system, history, prompt: body.data.message })) {
          fullReply += chunk;
          controller.enqueue(encoder.encode(chunk));
        }
      } finally {
        controller.close();
        if (fullReply) {
          await fetchMutation(
            api.ai.messages.appendMessage,
            { conversationId, role: "assistant", content: fullReply },
            { token: guard.token },
          );
        }
      }
    },
  });

  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
