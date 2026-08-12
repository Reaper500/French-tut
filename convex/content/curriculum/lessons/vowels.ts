import { LessonAuthoring } from "../types";

export const vowels: LessonAuthoring = {
  slug: "vowels",
  title: "French Vowels",
  order: 1,
  estimatedMinutes: 8,
  content: {
    learn: {
      title: "French Vowels",
      blocks: [
        {
          heading: "Six vowel letters, precise sounds",
          body: "French has the same six vowel letters as English — A, E, I, O, U, Y — but French vowels are shorter, purer, and don't glide the way English vowels often do.",
        },
        {
          heading: "One sound, not two",
          body: "In English, a vowel like the 'o' in 'go' actually glides from one sound to another. French vowels stay fixed — say 'eau' (water) and hold the same mouth shape the whole time.",
        },
      ],
      commonMistake:
        "English speakers often add a glide at the end of French vowels (turning 'o' into 'ow'). Keep your mouth still and stop the sound cleanly.",
    },
    see: {
      items: [
        { french: "a", english: "like 'a' in 'father', short", note: "chat (cat)" },
        { french: "e", english: "a relaxed, neutral 'uh'", note: "le (the)" },
        { french: "i", english: "like 'ee' in 'see', short and tight", note: "il (he)" },
        { french: "o", english: "like 'o' in 'go', but pure — no glide", note: "moto (motorbike)" },
        { french: "u", english: "round lips for 'oo', but say 'ee' — no English equivalent", note: "tu (you)" },
        { french: "y", english: "acts like 'i' — 'ee'", note: "stylo (pen)" },
      ],
    },
    listen: {
      items: [
        { french: "chat", hint: "'a' stays short and open — jaw relaxed, not stretched." },
        { french: "moto", hint: "'o' is pure — no drifting into 'ow' at the end." },
        { french: "tu", hint: "Round your lips like whistling, then say 'ee' without moving them." },
        { french: "stylo", hint: "The 'y' behaves exactly like a French 'i' — a tight 'ee'." },
      ],
    },
    review: {
      summaryPoints: [
        "French vowels are short and pure — no gliding into a second sound.",
        "U is the trickiest: round lips like 'oo', but say 'ee'.",
        "Y behaves like the vowel I.",
      ],
    },
  },
  vocabulary: [],
  practiceExercises: [
    {
      type: "multipleChoice",
      xpValue: 5,
      content: {
        type: "multipleChoice",
        prompt: "Which description matches the French 'u' sound, as in 'tu'?",
        options: [
          { id: "a", text: "Like 'oo' in 'food'" },
          { id: "b", text: "Round your lips like 'oo', but say 'ee'" },
          { id: "c", text: "Like 'uh' in 'cup'" },
          { id: "d", text: "Silent" },
        ],
        correctOptionId: "b",
      },
    },
    {
      type: "fillBlank",
      xpValue: 10,
      content: {
        type: "fillBlank",
        sentenceParts: ["Chat means cat, and the vowel sound stays short like the 'a' in ", "."],
        blanks: [{ acceptedAnswers: ["father", "father."] }],
        wordBank: ["father", "cake", "cat"],
      },
    },
  ],
  testExercises: [
    {
      type: "multipleChoice",
      xpValue: 5,
      content: {
        type: "multipleChoice",
        prompt: "What is a key difference between French and English vowels?",
        options: [
          { id: "a", text: "French vowels are longer" },
          { id: "b", text: "French vowels glide into a second sound" },
          { id: "c", text: "French vowels stay short and pure, without gliding" },
          { id: "d", text: "There is no difference" },
        ],
        correctOptionId: "c",
      },
    },
  ],
};
