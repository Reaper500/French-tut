import { guardAiRoute } from "@/lib/ai/routeGuard";
import { generateText } from "@/lib/ai/gemini";
import { buildPracticePrompt, practiceExerciseSchema } from "@/lib/ai/prompts";
import { practiceRequestSchema, generatedMultipleChoiceSchema } from "@/lib/validation/ai";

export async function POST(req: Request) {
  const body = practiceRequestSchema.safeParse(await req.json());
  if (!body.success) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const guard = await guardAiRoute("practice", body.data.lessonId);
  if (!guard.ok) return guard.response;

  const { system, prompt } = buildPracticePrompt(guard.context);
  const raw = await generateText({ system, prompt, jsonSchema: practiceExerciseSchema });

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(raw);
  } catch {
    return Response.json({ error: "AI response was not valid JSON" }, { status: 502 });
  }

  const validated = generatedMultipleChoiceSchema.safeParse(parsedJson);
  if (!validated.success) {
    return Response.json({ error: "AI response did not match the expected exercise shape" }, { status: 502 });
  }

  // Generated practice items are ephemeral — never written into the
  // `exercises` table, so AI can never silently expand the real curriculum.
  return Response.json({
    exercise: { type: "multipleChoice" as const, ...validated.data },
  });
}
