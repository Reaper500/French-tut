/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as ai_conversations from "../ai/conversations.js";
import type * as ai_messages from "../ai/messages.js";
import type * as ai_usage from "../ai/usage.js";
import type * as content_curriculum_index from "../content/curriculum/index.js";
import type * as content_curriculum_lessons_accents from "../content/curriculum/lessons/accents.js";
import type * as content_curriculum_lessons_alphabet from "../content/curriculum/lessons/alphabet.js";
import type * as content_curriculum_lessons_commonSounds from "../content/curriculum/lessons/commonSounds.js";
import type * as content_curriculum_lessons_greetings from "../content/curriculum/lessons/greetings.js";
import type * as content_curriculum_lessons_introductions from "../content/curriculum/lessons/introductions.js";
import type * as content_curriculum_lessons_vowels from "../content/curriculum/lessons/vowels.js";
import type * as content_curriculum_levels_level0GettingStarted from "../content/curriculum/levels/level0GettingStarted.js";
import type * as content_curriculum_levels_level1FirstWords from "../content/curriculum/levels/level1FirstWords.js";
import type * as content_curriculum_types from "../content/curriculum/types.js";
import type * as exerciseAttempts from "../exerciseAttempts.js";
import type * as exercises from "../exercises.js";
import type * as lessonProgress from "../lessonProgress.js";
import type * as lessons from "../lessons.js";
import type * as levels from "../levels.js";
import type * as lib_aiLimits from "../lib/aiLimits.js";
import type * as lib_auth from "../lib/auth.js";
import type * as lib_streaks from "../lib/streaks.js";
import type * as lib_xp from "../lib/xp.js";
import type * as modules from "../modules.js";
import type * as progress from "../progress.js";
import type * as seed_seedCurriculum from "../seed/seedCurriculum.js";
import type * as users from "../users.js";
import type * as vocabulary from "../vocabulary.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "ai/conversations": typeof ai_conversations;
  "ai/messages": typeof ai_messages;
  "ai/usage": typeof ai_usage;
  "content/curriculum/index": typeof content_curriculum_index;
  "content/curriculum/lessons/accents": typeof content_curriculum_lessons_accents;
  "content/curriculum/lessons/alphabet": typeof content_curriculum_lessons_alphabet;
  "content/curriculum/lessons/commonSounds": typeof content_curriculum_lessons_commonSounds;
  "content/curriculum/lessons/greetings": typeof content_curriculum_lessons_greetings;
  "content/curriculum/lessons/introductions": typeof content_curriculum_lessons_introductions;
  "content/curriculum/lessons/vowels": typeof content_curriculum_lessons_vowels;
  "content/curriculum/levels/level0GettingStarted": typeof content_curriculum_levels_level0GettingStarted;
  "content/curriculum/levels/level1FirstWords": typeof content_curriculum_levels_level1FirstWords;
  "content/curriculum/types": typeof content_curriculum_types;
  exerciseAttempts: typeof exerciseAttempts;
  exercises: typeof exercises;
  lessonProgress: typeof lessonProgress;
  lessons: typeof lessons;
  levels: typeof levels;
  "lib/aiLimits": typeof lib_aiLimits;
  "lib/auth": typeof lib_auth;
  "lib/streaks": typeof lib_streaks;
  "lib/xp": typeof lib_xp;
  modules: typeof modules;
  progress: typeof progress;
  "seed/seedCurriculum": typeof seed_seedCurriculum;
  users: typeof users;
  vocabulary: typeof vocabulary;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
