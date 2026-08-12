import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { requireUser } from "../lib/auth";

export const getOrCreateConversation = mutation({
  args: { lessonId: v.id("lessons") },
  handler: async (ctx, { lessonId }) => {
    const user = await requireUser(ctx);

    const existing = await ctx.db
      .query("aiConversations")
      .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", lessonId))
      .unique();
    if (existing) return existing._id;

    const now = Date.now();
    return await ctx.db.insert("aiConversations", {
      userId: user._id,
      lessonId,
      createdAt: now,
      lastMessageAt: now,
    });
  },
});

export const getConversationForLesson = query({
  args: { lessonId: v.id("lessons") },
  handler: async (ctx, { lessonId }) => {
    const user = await requireUser(ctx);
    return await ctx.db
      .query("aiConversations")
      .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", lessonId))
      .unique();
  },
});
