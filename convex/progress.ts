import { query, QueryCtx } from "./_generated/server";
import { requireUser } from "./lib/auth";
import { Doc } from "./_generated/dataModel";

async function flattenCurriculum(ctx: QueryCtx) {
  const levels = (await ctx.db.query("levels").collect()).sort((a, b) => a.order - b.order);
  const flat: { lesson: Doc<"lessons">; module: Doc<"modules">; level: Doc<"levels"> }[] = [];

  for (const level of levels) {
    const modules = (
      await ctx.db
        .query("modules")
        .withIndex("by_level", (q) => q.eq("levelId", level._id))
        .collect()
    ).sort((a, b) => a.order - b.order);

    for (const courseModule of modules) {
      const lessons = (
        await ctx.db
          .query("lessons")
          .withIndex("by_module", (q) => q.eq("moduleId", courseModule._id))
          .collect()
      ).sort((a, b) => a.order - b.order);

      for (const lesson of lessons) {
        flat.push({ lesson, module: courseModule, level });
      }
    }
  }

  return flat;
}

export const getContinueLesson = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    const flat = await flattenCurriculum(ctx);

    for (const entry of flat) {
      const progress = await ctx.db
        .query("lessonProgress")
        .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", entry.lesson._id))
        .unique();
      if (!progress || progress.status !== "completed") {
        return {
          lessonSlug: entry.lesson.slug,
          lessonTitle: entry.lesson.title,
          moduleTitle: entry.module.title,
          levelTitle: entry.level.title,
          status: progress?.status ?? "not_started",
        };
      }
    }

    return null;
  },
});

export const getOverallProgress = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    const flat = await flattenCurriculum(ctx);
    const totalLessons = flat.length;

    const completedRows = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
    const completedLessons = completedRows.filter((r) => r.status === "completed").length;

    return {
      totalLessons,
      completedLessons,
      percent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
    };
  },
});

/**
 * Sequential lesson status for the whole curriculum: every lesson before the
 * first incomplete one is "completed", the first incomplete one is "current",
 * and everything after that is "locked" — mirrors getContinueLesson's logic
 * so the learning-path UI and the dashboard CTA never disagree.
 */
export const getCurriculumProgress = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    const flat = await flattenCurriculum(ctx);

    let unlockedSoFar = true;
    const result = [];
    for (const entry of flat) {
      const progress = await ctx.db
        .query("lessonProgress")
        .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", entry.lesson._id))
        .unique();

      if (progress?.status === "completed") {
        result.push({ lessonId: entry.lesson._id, status: "completed" as const });
        continue;
      }

      if (unlockedSoFar) {
        result.push({ lessonId: entry.lesson._id, status: "current" as const });
        unlockedSoFar = false;
      } else {
        result.push({ lessonId: entry.lesson._id, status: "locked" as const });
      }
    }

    return result;
  },
});

export const getWeakAreas = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    const attempts = await ctx.db
      .query("exerciseAttempts")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    const byModule = new Map<string, { moduleId: string; correct: number; total: number }>();

    for (const attempt of attempts) {
      const lesson = await ctx.db.get(attempt.lessonId);
      if (!lesson) continue;
      const key = lesson.moduleId;
      const entry = byModule.get(key) ?? { moduleId: key, correct: 0, total: 0 };
      entry.total += 1;
      if (attempt.isCorrect) entry.correct += 1;
      byModule.set(key, entry);
    }

    const withAccuracy = await Promise.all(
      Array.from(byModule.values())
        .filter((entry) => entry.total >= 3)
        .map(async (entry) => {
          const moduleDoc = await ctx.db.get(entry.moduleId as Doc<"modules">["_id"]);
          return {
            moduleTitle: moduleDoc?.title ?? "Unknown",
            accuracy: Math.round((entry.correct / entry.total) * 100),
            attempts: entry.total,
          };
        }),
    );

    return withAccuracy
      .filter((entry) => entry.accuracy < 80)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 3);
  },
});
