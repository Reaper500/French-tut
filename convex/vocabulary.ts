import { v } from "convex/values";
import { query } from "./_generated/server";

export const getVocabularyForModule = query({
  args: { moduleId: v.id("modules") },
  handler: async (ctx, { moduleId }) => {
    return await ctx.db
      .query("vocabulary")
      .withIndex("by_module", (q) => q.eq("moduleId", moduleId))
      .collect();
  },
});
