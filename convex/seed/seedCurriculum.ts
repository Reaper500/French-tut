import { internalMutation } from "../_generated/server";
import { Id } from "../_generated/dataModel";
import { frenchBeginnerCourse } from "../content/curriculum";
import {
  CourseAuthoring,
  LevelAuthoring,
  ModuleAuthoring,
  LessonAuthoring,
} from "../content/curriculum/types";
import { MutationCtx } from "../_generated/server";

async function upsertCourse(ctx: MutationCtx, course: CourseAuthoring) {
  const existing = await ctx.db
    .query("courses")
    .withIndex("by_slug", (q) => q.eq("slug", course.slug))
    .unique();

  const fields = {
    slug: course.slug,
    title: course.title,
    sourceLanguage: course.sourceLanguage,
    targetLanguage: course.targetLanguage,
    description: course.description,
  };

  if (existing) {
    await ctx.db.patch(existing._id, fields);
    return existing._id;
  }
  return await ctx.db.insert("courses", fields);
}

async function upsertLevel(
  ctx: MutationCtx,
  courseId: Id<"courses">,
  level: LevelAuthoring,
) {
  const existing = await ctx.db
    .query("levels")
    .withIndex("by_slug", (q) => q.eq("slug", level.slug))
    .unique();

  const fields = {
    courseId,
    slug: level.slug,
    title: level.title,
    description: level.description,
    order: level.order,
  };

  if (existing) {
    await ctx.db.patch(existing._id, fields);
    return existing._id;
  }
  return await ctx.db.insert("levels", fields);
}

async function upsertModule(
  ctx: MutationCtx,
  levelId: Id<"levels">,
  module: ModuleAuthoring,
) {
  const existing = await ctx.db
    .query("modules")
    .withIndex("by_slug", (q) => q.eq("slug", module.slug))
    .unique();

  const fields = {
    levelId,
    slug: module.slug,
    title: module.title,
    description: module.description,
    order: module.order,
  };

  if (existing) {
    await ctx.db.patch(existing._id, fields);
    return existing._id;
  }
  return await ctx.db.insert("modules", fields);
}

async function upsertLesson(
  ctx: MutationCtx,
  moduleId: Id<"modules">,
  lesson: LessonAuthoring,
) {
  const existing = await ctx.db
    .query("lessons")
    .withIndex("by_slug", (q) => q.eq("slug", lesson.slug))
    .unique();

  const fields = {
    moduleId,
    slug: lesson.slug,
    title: lesson.title,
    order: lesson.order,
    estimatedMinutes: lesson.estimatedMinutes,
    content: lesson.content,
  };

  if (existing) {
    await ctx.db.patch(existing._id, fields);
    return existing._id;
  }
  return await ctx.db.insert("lessons", fields);
}

async function replaceLessonExercises(
  ctx: MutationCtx,
  lessonId: Id<"lessons">,
  lesson: LessonAuthoring,
) {
  const existing = await ctx.db
    .query("exercises")
    .withIndex("by_lesson_stage", (q) => q.eq("lessonId", lessonId))
    .collect();
  for (const doc of existing) {
    await ctx.db.delete(doc._id);
  }

  for (const [stage, list] of [
    ["practice", lesson.practiceExercises],
    ["test", lesson.testExercises],
  ] as const) {
    for (let i = 0; i < list.length; i++) {
      const exercise = list[i];
      await ctx.db.insert("exercises", {
        lessonId,
        stage,
        order: i,
        type: exercise.type,
        content: exercise.content,
        xpValue: exercise.xpValue,
      });
    }
  }
}

async function replaceModuleVocabulary(
  ctx: MutationCtx,
  moduleId: Id<"modules">,
  module: ModuleAuthoring,
) {
  const existing = await ctx.db
    .query("vocabulary")
    .withIndex("by_module", (q) => q.eq("moduleId", moduleId))
    .collect();
  for (const doc of existing) {
    await ctx.db.delete(doc._id);
  }

  for (const lesson of module.lessons) {
    for (const vocab of lesson.vocabulary) {
      await ctx.db.insert("vocabulary", {
        moduleId,
        french: vocab.french,
        english: vocab.english,
        partOfSpeech: vocab.partOfSpeech,
        exampleSentence: vocab.exampleSentence,
      });
    }
  }
}

export const run = internalMutation({
  args: {},
  handler: async (ctx) => {
    const course = frenchBeginnerCourse;
    const courseId = await upsertCourse(ctx, course);

    let levelCount = 0;
    let moduleCount = 0;
    let lessonCount = 0;

    for (const level of course.levels) {
      const levelId = await upsertLevel(ctx, courseId, level);
      levelCount++;

      for (const courseModule of level.modules) {
        const moduleId = await upsertModule(ctx, levelId, courseModule);
        moduleCount++;

        for (const lesson of courseModule.lessons) {
          const lessonId = await upsertLesson(ctx, moduleId, lesson);
          lessonCount++;
          await replaceLessonExercises(ctx, lessonId, lesson);
        }

        await replaceModuleVocabulary(ctx, moduleId, courseModule);
      }
    }

    return { levelCount, moduleCount, lessonCount };
  },
});
