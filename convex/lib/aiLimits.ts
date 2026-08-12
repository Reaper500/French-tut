export type AiFunctionType = "explain" | "correct" | "practice" | "tutor";

/** Daily per-user message/call limits, by plan tier. Shared between the
 * Convex usage-tracking mutation and the Next.js AI routes. */
export const AI_LIMITS: Record<"free" | "premium", Record<AiFunctionType, number>> = {
  free: { explain: 20, correct: 20, practice: 10, tutor: 15 },
  premium: { explain: 200, correct: 200, practice: 100, tutor: 150 },
};
