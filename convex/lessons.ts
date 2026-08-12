import { v } from "convex/values";
import { query } from "./_generated/server";
import { requireUser } from "./lib/auth";

export const listLessonsByModule = query({
  args: { moduleId: v.id("modules") },
  handler: async (ctx, { moduleId }) => {
    const lessons = await ctx.db
      .query("lessons")
      .withIndex("by_module", (q) => q.eq("moduleId", moduleId))
      .collect();
    return lessons.sort((a, b) => a.order - b.order);
  },
});

export const getLessonBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    return await ctx.db
      .query("lessons")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
  },
});

/** Lesson plus its module and level, for breadcrumbs and navigation context. */
export const getLessonDetail = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    const lesson = await ctx.db
      .query("lessons")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
    if (!lesson) return null;

    const lessonModule = await ctx.db.get(lesson.moduleId);
    if (!lessonModule) return null;

    const level = await ctx.db.get(lessonModule.levelId);
    if (!level) return null;

    const siblingLessons = await ctx.db
      .query("lessons")
      .withIndex("by_module", (q) => q.eq("moduleId", lessonModule._id))
      .collect();
    siblingLessons.sort((a, b) => a.order - b.order);

    return { lesson, module: lessonModule, level, siblingLessons };
  },
});

/**
 * Everything the AI service layer needs to stay scoped to what the learner
 * is currently studying: lesson/module/level titles, this module's
 * vocabulary, and the caller's recent mistakes in this lesson.
 */
export const getLessonAiContext = query({
  args: { lessonId: v.id("lessons") },
  handler: async (ctx, { lessonId }) => {
    const user = await requireUser(ctx);
    const lesson = await ctx.db.get(lessonId);
    if (!lesson) return null;

    const lessonModule = await ctx.db.get(lesson.moduleId);
    if (!lessonModule) return null;

    const level = await ctx.db.get(lessonModule.levelId);
    if (!level) return null;

    const vocabulary = await ctx.db
      .query("vocabulary")
      .withIndex("by_module", (q) => q.eq("moduleId", lessonModule._id))
      .collect();

    const recentAttempts = await ctx.db
      .query("exerciseAttempts")
      .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", lessonId))
      .collect();
    const recentMistakes = recentAttempts
      .filter((a) => !a.isCorrect)
      .sort((a, b) => b.attemptedAt - a.attemptedAt)
      .slice(0, 5);

    return {
      levelTitle: level.title,
      moduleTitle: lessonModule.title,
      lessonTitle: lesson.title,
      lessonContent: lesson.content,
      vocabulary: vocabulary.map((v) => ({ french: v.french, english: v.english })),
      recentMistakeCount: recentMistakes.length,
    };
  },
});
