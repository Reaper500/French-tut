import { v } from "convex/values";
import { query } from "./_generated/server";

export const listModulesByLevel = query({
  args: { levelId: v.id("levels") },
  handler: async (ctx, { levelId }) => {
    const modules = await ctx.db
      .query("modules")
      .withIndex("by_level", (q) => q.eq("levelId", levelId))
      .collect();
    return modules.sort((a, b) => a.order - b.order);
  },
});

export const getModuleBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    return await ctx.db
      .query("modules")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
  },
});
