import { z } from "zod";

export const explainRequestSchema = z.object({
  lessonId: z.string(),
  question: z.string().min(1).max(500),
});

export const correctRequestSchema = z.object({
  lessonId: z.string(),
  sentence: z.string().min(1).max(500),
});

export const practiceRequestSchema = z.object({
  lessonId: z.string(),
});

export const tutorRequestSchema = z.object({
  lessonId: z.string(),
  message: z.string().min(1).max(500),
});

/** Validates Gemini's practice-generator output before it ever reaches the
 * client — matches the multipleChoice branch of ExerciseContent. */
export const generatedMultipleChoiceSchema = z.object({
  prompt: z.string().min(1),
  options: z
    .array(z.object({ id: z.string().min(1), text: z.string().min(1) }))
    .min(2)
    .max(6),
  correctOptionId: z.string().min(1),
  explanation: z.string().optional(),
});
