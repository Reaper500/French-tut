import "server-only";
import { fetchQuery } from "convex/nextjs";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";

export type LessonAiContext = NonNullable<
  Awaited<ReturnType<typeof fetchQuery<typeof api.lessons.getLessonAiContext>>>
>;

/** Loads the lesson/module/level/vocab/recent-mistakes context that keeps
 * every AI function scoped to what the learner is currently studying. */
export async function getLessonAiContext(
  lessonId: Id<"lessons">,
  token: string,
): Promise<LessonAiContext | null> {
  return await fetchQuery(api.lessons.getLessonAiContext, { lessonId }, { token });
}
