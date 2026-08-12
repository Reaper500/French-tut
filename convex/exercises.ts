import { v } from "convex/values";
import { query } from "./_generated/server";

export const listExercisesByLessonStage = query({
  args: {
    lessonId: v.id("lessons"),
    stage: v.union(v.literal("practice"), v.literal("test")),
  },
  handler: async (ctx, { lessonId, stage }) => {
    const exercises = await ctx.db
      .query("exercises")
      .withIndex("by_lesson_stage", (q) => q.eq("lessonId", lessonId).eq("stage", stage))
      .collect();
    return exercises.sort((a, b) => a.order - b.order);
  },
});
