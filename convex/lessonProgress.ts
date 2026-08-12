import { v } from "convex/values";
import { mutation } from "./_generated/server";
import { requireUser } from "./lib/auth";
import { calculateLessonXp } from "./lib/xp";
import { nextStreakState } from "./lib/streaks";

function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export const startLesson = mutation({
  args: { lessonId: v.id("lessons") },
  handler: async (ctx, { lessonId }) => {
    const user = await requireUser(ctx);
    const lesson = await ctx.db.get(lessonId);
    if (!lesson) throw new Error("Lesson not found");

    const existing = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", lessonId))
      .unique();

    if (existing) {
      if (existing.status === "not_started") {
        await ctx.db.patch(existing._id, { status: "in_progress", lastAccessedAt: Date.now() });
      } else {
        await ctx.db.patch(existing._id, { lastAccessedAt: Date.now() });
      }
      return existing._id;
    }

    return await ctx.db.insert("lessonProgress", {
      userId: user._id,
      lessonId,
      moduleId: lesson.moduleId,
      levelId: (await ctx.db.get(lesson.moduleId))!.levelId,
      status: "in_progress",
      stageProgress: [],
      lastAccessedAt: Date.now(),
    });
  },
});

export const advanceStage = mutation({
  args: { lessonId: v.id("lessons"), stage: v.string() },
  handler: async (ctx, { lessonId, stage }) => {
    const user = await requireUser(ctx);
    const progress = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", lessonId))
      .unique();
    if (!progress) return;

    const stageProgress = progress.stageProgress.includes(stage)
      ? progress.stageProgress
      : [...progress.stageProgress, stage];

    await ctx.db.patch(progress._id, { stageProgress, lastAccessedAt: Date.now() });
  },
});

export const completeLesson = mutation({
  args: { lessonId: v.id("lessons") },
  handler: async (ctx, { lessonId }) => {
    const user = await requireUser(ctx);
    const lesson = await ctx.db.get(lessonId);
    if (!lesson) throw new Error("Lesson not found");

    const progress = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", lessonId))
      .unique();
    if (!progress) throw new Error("Lesson was not started");

    // Take only this user's most recent attempt per exercise for this lesson,
    // so replays don't double-count XP or skew the score.
    const attempts = await ctx.db
      .query("exerciseAttempts")
      .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", lessonId))
      .collect();
    const latestByExercise = new Map<string, (typeof attempts)[number]>();
    for (const attempt of attempts) {
      const existing = latestByExercise.get(attempt.exerciseId);
      if (!existing || attempt.attemptedAt > existing.attemptedAt) {
        latestByExercise.set(attempt.exerciseId, attempt);
      }
    }

    const graded = await Promise.all(
      Array.from(latestByExercise.values()).map(async (attempt) => {
        const exercise = await ctx.db.get(attempt.exerciseId);
        return {
          isCorrect: attempt.isCorrect,
          xpValue: exercise?.xpValue ?? 0,
          stage: exercise?.stage,
        };
      }),
    );

    const xpEarned = calculateLessonXp(graded);
    const testResults = graded.filter((g) => g.stage === "test");
    const testScore =
      testResults.length > 0
        ? Math.round((testResults.filter((r) => r.isCorrect).length / testResults.length) * 100)
        : undefined;

    const now = Date.now();
    await ctx.db.patch(progress._id, {
      status: "completed",
      testScore,
      xpEarned,
      completedAt: now,
      lastAccessedAt: now,
      stageProgress: progress.stageProgress.includes("complete")
        ? progress.stageProgress
        : [...progress.stageProgress, "complete"],
    });

    const today = todayDateKey();
    const streak = nextStreakState(
      {
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        lastActiveDate: user.lastActiveDate,
      },
      today,
    );

    await ctx.db.patch(user._id, {
      xpTotal: user.xpTotal + xpEarned,
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      lastActiveDate: streak.lastActiveDate,
      updatedAt: now,
    });

    return {
      xpEarned,
      testScore,
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
    };
  },
});
