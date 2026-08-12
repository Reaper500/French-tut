import { guardAiRoute } from "@/lib/ai/routeGuard";
import { generateText } from "@/lib/ai/gemini";
import { buildCorrectPrompt } from "@/lib/ai/prompts";
import { correctRequestSchema } from "@/lib/validation/ai";

export async function POST(req: Request) {
  const body = correctRequestSchema.safeParse(await req.json());
  if (!body.success) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const guard = await guardAiRoute("correct", body.data.lessonId);
  if (!guard.ok) return guard.response;

  const { system, prompt } = buildCorrectPrompt(guard.context, body.data.sentence);
  const feedback = await generateText({ system, prompt });

  return Response.json({ feedback });
}
