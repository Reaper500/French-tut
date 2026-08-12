import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { requireUser } from "../lib/auth";
import { AI_LIMITS, AiFunctionType } from "../lib/aiLimits";

const functionTypeValidator = v.union(
  v.literal("explain"),
  v.literal("correct"),
  v.literal("practice"),
  v.literal("tutor"),
);

function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

const EMPTY_COUNTS = { explain: 0, correct: 0, practice: 0, tutor: 0 };

/**
 * Atomically checks the caller's remaining quota for one AI function and, if
 * available, increments it. Returns { allowed: false } instead of throwing
 * so the route can respond with a clean 429 without calling Gemini.
 */
export const checkAndIncrementUsage = mutation({
  args: { functionType: functionTypeValidator },
  handler: async (ctx, { functionType }) => {
    const user = await requireUser(ctx);
    const dateKey = todayDateKey();
    const limit = AI_LIMITS[user.plan][functionType as AiFunctionType];

    const existing = await ctx.db
      .query("aiUsage")
      .withIndex("by_user_date", (q) => q.eq("userId", user._id).eq("dateKey", dateKey))
      .unique();

    const currentCount = existing?.counts[functionType] ?? 0;
    if (currentCount >= limit) {
      return { allowed: false, remaining: 0, limit };
    }

    if (existing) {
      await ctx.db.patch(existing._id, {
        counts: { ...existing.counts, [functionType]: currentCount + 1 },
      });
    } else {
      await ctx.db.insert("aiUsage", {
        userId: user._id,
        dateKey,
        counts: { ...EMPTY_COUNTS, [functionType]: 1 },
      });
    }

    return { allowed: true, remaining: limit - currentCount - 1, limit };
  },
});

export const getTodayUsage = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx);
    const dateKey = todayDateKey();

    const existing = await ctx.db
      .query("aiUsage")
      .withIndex("by_user_date", (q) => q.eq("userId", user._id).eq("dateKey", dateKey))
      .unique();

    const counts = existing?.counts ?? EMPTY_COUNTS;
    const limits = AI_LIMITS[user.plan];

    return {
      counts,
      limits,
      remaining: {
        explain: limits.explain - counts.explain,
        correct: limits.correct - counts.correct,
        practice: limits.practice - counts.practice,
        tutor: limits.tutor - counts.tutor,
      },
    };
  },
});
