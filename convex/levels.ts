import { v } from "convex/values";
import { query } from "./_generated/server";

export const listLevels = query({
  args: {},
  handler: async (ctx) => {
    const levels = await ctx.db.query("levels").collect();
    return levels.sort((a, b) => a.order - b.order);
  },
});

export const getLevelBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    return await ctx.db
      .query("levels")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
  },
});
