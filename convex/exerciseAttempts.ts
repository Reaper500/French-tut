import { v } from "convex/values";
import { mutation } from "./_generated/server";
import { requireUser } from "./lib/auth";

export const recordAttempt = mutation({
  args: {
    exerciseId: v.id("exercises"),
    lessonId: v.id("lessons"),
    answer: v.any(),
    isCorrect: v.boolean(),
    timeSpentMs: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    await ctx.db.insert("exerciseAttempts", {
      userId: user._id,
      exerciseId: args.exerciseId,
      lessonId: args.lessonId,
      answer: args.answer,
      isCorrect: args.isCorrect,
      timeSpentMs: args.timeSpentMs,
      attemptedAt: Date.now(),
    });
  },
});
