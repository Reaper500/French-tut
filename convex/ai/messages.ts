import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { requireUser } from "../lib/auth";

export const listMessages = query({
  args: { conversationId: v.id("aiConversations") },
  handler: async (ctx, { conversationId }) => {
    const user = await requireUser(ctx);
    const conversation = await ctx.db.get(conversationId);
    if (!conversation || conversation.userId !== user._id) {
      throw new Error("Not found");
    }

    return await ctx.db
      .query("aiMessages")
      .withIndex("by_conversation", (q) => q.eq("conversationId", conversationId))
      .collect();
  },
});

export const appendMessage = mutation({
  args: {
    conversationId: v.id("aiConversations"),
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
  },
  handler: async (ctx, { conversationId, role, content }) => {
    const user = await requireUser(ctx);
    const conversation = await ctx.db.get(conversationId);
    if (!conversation || conversation.userId !== user._id) {
      throw new Error("Not found");
    }

    const now = Date.now();
    await ctx.db.insert("aiMessages", { conversationId, role, content, createdAt: now });
    await ctx.db.patch(conversationId, { lastMessageAt: now });
  },
});
