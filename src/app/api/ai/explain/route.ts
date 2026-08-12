import { guardAiRoute } from "@/lib/ai/routeGuard";
import { generateText } from "@/lib/ai/gemini";
import { buildExplainPrompt } from "@/lib/ai/prompts";
import { explainRequestSchema } from "@/lib/validation/ai";

export async function POST(req: Request) {
  const body = explainRequestSchema.safeParse(await req.json());
  if (!body.success) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const guard = await guardAiRoute("explain", body.data.lessonId);
  if (!guard.ok) return guard.response;

  const { system, prompt } = buildExplainPrompt(guard.context, body.data.question);
  const answer = await generateText({ system, prompt });

  return Response.json({ answer });
}
