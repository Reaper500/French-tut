import "server-only";
import { auth } from "@clerk/nextjs/server";
import { fetchMutation } from "convex/nextjs";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";
import { getLessonAiContext, LessonAiContext } from "./contextBuilder";
import type { AiFunctionType } from "./limits";

export type RouteGuardResult =
  | { ok: true; token: string; context: LessonAiContext }
  | { ok: false; response: Response };

/** Shared entry checks for every AI route: authenticated, under today's
 * usage limit, and the lesson exists — so Gemini is only ever called for a
 * verified, in-scope request. */
export async function guardAiRoute(
  functionType: AiFunctionType,
  lessonId: string,
): Promise<RouteGuardResult> {
  const { userId, getToken } = await auth();
  if (!userId) {
    return { ok: false, response: Response.json({ error: "Unauthenticated" }, { status: 401 }) };
  }

  const token = await getToken({ template: "convex" });
  if (!token) {
    return { ok: false, response: Response.json({ error: "Unauthenticated" }, { status: 401 }) };
  }

  const usage = await fetchMutation(api.ai.usage.checkAndIncrementUsage, { functionType }, { token });
  if (!usage.allowed) {
    return {
      ok: false,
      response: Response.json({ error: "Daily AI limit reached", limit: usage.limit }, { status: 429 }),
    };
  }

  const context = await getLessonAiContext(lessonId as Id<"lessons">, token);
  if (!context) {
    return { ok: false, response: Response.json({ error: "Lesson not found" }, { status: 404 }) };
  }

  return { ok: true, token, context };
}
