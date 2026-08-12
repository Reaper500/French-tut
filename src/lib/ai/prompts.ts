import { Type } from "@google/genai";
import type { LessonAiContext } from "./contextBuilder";

function scopePreamble(context: LessonAiContext): string {
  const vocabList = context.vocabulary.map((v) => `${v.french} = ${v.english}`).join("; ");

  return [
    "You are a friendly, patient French tutor for an absolute-beginner learner from Nigeria learning through a structured course.",
    `The learner is currently on: ${context.levelTitle} > ${context.moduleTitle} > ${context.lessonTitle}.`,
    vocabList
      ? `Vocabulary and phrases covered so far in this lesson: ${vocabList}.`
      : "This lesson focuses on pronunciation and sounds rather than vocabulary.",
    "Stay strictly within this lesson's vocabulary and grammar level. Use short, simple French with English explanations.",
    "If the learner asks about something well beyond this lesson's scope, gently answer briefly but steer them back to what they're currently learning — never replace the course curriculum.",
    "Respond in plain text only — no markdown formatting, no asterisks, no bullet points, no headings.",
  ].join(" ");
}

export function buildExplainPrompt(context: LessonAiContext, question: string) {
  return {
    system: `${scopePreamble(context)} Your job right now: give a short, clear explanation (3-5 sentences max) answering the learner's question about this lesson.`,
    prompt: question,
  };
}

export function buildCorrectPrompt(context: LessonAiContext, sentence: string) {
  return {
    system: `${scopePreamble(context)} Your job right now: the learner wrote a French sentence attempting to use this lesson's material. Point out what's wrong in plain English in 1-2 sentences, then give the corrected French sentence on its own line prefixed with "Correct: ". If it's already correct, say so briefly.`,
    prompt: `Check this sentence: "${sentence}"`,
  };
}

export const practiceExerciseSchema = {
  type: Type.OBJECT,
  properties: {
    prompt: { type: Type.STRING },
    options: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          text: { type: Type.STRING },
        },
        required: ["id", "text"],
      },
    },
    correctOptionId: { type: Type.STRING },
    explanation: { type: Type.STRING },
  },
  required: ["prompt", "options", "correctOptionId"],
};

export function buildPracticePrompt(context: LessonAiContext) {
  return {
    system: `${scopePreamble(context)} Your job right now: generate ONE new multiple-choice practice question using only the vocabulary/phrases listed above — do not introduce new words. Provide exactly 4 options with short, distinct ids like "a","b","c","d", and a brief explanation of the correct answer.`,
    prompt: "Generate a new multiple-choice practice question for this lesson.",
  };
}

export function buildTutorSystemPrompt(context: LessonAiContext) {
  return `${scopePreamble(context)} You are having a short back-and-forth conversation to help the learner practice. Keep replies to 1-3 sentences, ask a simple follow-up question in French when appropriate, and never overwhelm a beginner with too much new vocabulary at once.`;
}
