import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),

    // onboarding / profile
    onboardingCompleted: v.boolean(),
    level: v.optional(v.string()),
    goal: v.optional(v.string()),
    dailyGoalMinutes: v.optional(v.number()),

    // progress rollups
    xpTotal: v.number(),
    currentStreak: v.number(),
    longestStreak: v.number(),
    lastActiveDate: v.optional(v.string()),

    // billing/tier (drives AI limits)
    plan: v.union(v.literal("free"), v.literal("premium")),

    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_clerkId", ["clerkId"]),

  courses: defineTable({
    slug: v.string(),
    title: v.string(),
    sourceLanguage: v.string(),
    targetLanguage: v.string(),
    description: v.string(),
  }).index("by_slug", ["slug"]),

  levels: defineTable({
    courseId: v.id("courses"),
    slug: v.string(),
    title: v.string(),
    description: v.string(),
    order: v.number(),
  })
    .index("by_course", ["courseId"])
    .index("by_slug", ["slug"]),

  modules: defineTable({
    levelId: v.id("levels"),
    slug: v.string(),
    title: v.string(),
    description: v.string(),
    order: v.number(),
  })
    .index("by_level", ["levelId"])
    .index("by_slug", ["slug"]),

  lessons: defineTable({
    moduleId: v.id("modules"),
    slug: v.string(),
    title: v.string(),
    order: v.number(),
    estimatedMinutes: v.number(),
    content: v.object({
      learn: v.any(),
      see: v.any(),
      listen: v.any(),
      review: v.any(),
    }),
  })
    .index("by_module", ["moduleId"])
    .index("by_slug", ["slug"]),

  exercises: defineTable({
    lessonId: v.id("lessons"),
    stage: v.union(v.literal("practice"), v.literal("test")),
    order: v.number(),
    type: v.union(
      v.literal("multipleChoice"),
      v.literal("translation"),
      v.literal("fillBlank"),
      v.literal("wordOrdering"),
      v.literal("matching"),
    ),
    content: v.any(),
    xpValue: v.number(),
  }).index("by_lesson_stage", ["lessonId", "stage"]),

  vocabulary: defineTable({
    moduleId: v.id("modules"),
    french: v.string(),
    english: v.string(),
    partOfSpeech: v.optional(v.string()),
    exampleSentence: v.optional(v.string()),
    audioUrl: v.optional(v.string()),
  }).index("by_module", ["moduleId"]),

  exerciseAttempts: defineTable({
    userId: v.id("users"),
    exerciseId: v.id("exercises"),
    lessonId: v.id("lessons"),
    answer: v.any(),
    isCorrect: v.boolean(),
    timeSpentMs: v.number(),
    attemptedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_lesson", ["userId", "lessonId"]),

  lessonProgress: defineTable({
    userId: v.id("users"),
    lessonId: v.id("lessons"),
    moduleId: v.id("modules"),
    levelId: v.id("levels"),
    status: v.union(
      v.literal("not_started"),
      v.literal("in_progress"),
      v.literal("completed"),
    ),
    stageProgress: v.array(v.string()),
    testScore: v.optional(v.number()),
    xpEarned: v.optional(v.number()),
    lastAccessedAt: v.number(),
    completedAt: v.optional(v.number()),
  })
    .index("by_user_lesson", ["userId", "lessonId"])
    .index("by_user", ["userId"]),

  userVocabulary: defineTable({
    userId: v.id("users"),
    vocabularyId: v.id("vocabulary"),
    timesCorrect: v.number(),
    timesIncorrect: v.number(),
    masteryLevel: v.union(v.literal("new"), v.literal("learning"), v.literal("known")),
    lastSeenAt: v.number(),
  })
    .index("by_user_vocab", ["userId", "vocabularyId"])
    .index("by_user", ["userId"]),

  aiConversations: defineTable({
    userId: v.id("users"),
    lessonId: v.id("lessons"),
    title: v.optional(v.string()),
    createdAt: v.number(),
    lastMessageAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_lesson", ["userId", "lessonId"]),

  aiMessages: defineTable({
    conversationId: v.id("aiConversations"),
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
    createdAt: v.number(),
  }).index("by_conversation", ["conversationId"]),

  aiUsage: defineTable({
    userId: v.id("users"),
    dateKey: v.string(),
    counts: v.object({
      explain: v.number(),
      correct: v.number(),
      practice: v.number(),
      tutor: v.number(),
    }),
  }).index("by_user_date", ["userId", "dateKey"]),
});
