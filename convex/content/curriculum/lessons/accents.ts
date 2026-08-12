import { LessonAuthoring } from "../types";

export const accents: LessonAuthoring = {
  slug: "accents",
  title: "French Accents",
  order: 2,
  estimatedMinutes: 8,
  content: {
    learn: {
      title: "French Accents",
      blocks: [
        {
          heading: "Accents change sound, not just spelling",
          body: "French accent marks aren't decoration — each one tells you how to pronounce a letter, or distinguishes two words that would otherwise look identical.",
        },
        {
          heading: "The marks you'll see most",
          body: "é, è, ê, ë appear on 'e'. à, â appear on 'a'. î, ï appear on 'i'. ô appears on 'o'. ù, û appear on 'u'. ç appears under 'c'. You'll meet all of these in this lesson.",
        },
      ],
      commonMistake:
        "Don't skip accents when writing — 'a' and 'à' are different words (has vs. to/at), and mispronouncing é vs è changes how understandable you are.",
    },
    see: {
      items: [
        { french: "é (accent aigu)", english: "closed 'ay' sound", note: "café" },
        { french: "è (accent grave)", english: "open 'eh' sound", note: "mère (mother)" },
        { french: "ê (accent circonflexe)", english: "open 'eh', slightly longer", note: "être (to be)" },
        { french: "ë (tréma)", english: "pronounce separately from the vowel before it", note: "Noël (Christmas)" },
        { french: "à (accent grave)", english: "same sound as 'a', distinguishes words", note: "à (to/at) vs a (has)" },
        { french: "â (accent circonflexe)", english: "a slightly deeper 'a'", note: "âge (age)" },
        { french: "î / ï", english: "same as 'i', ï separates from the vowel before it", note: "naïve" },
        { french: "ô (accent circonflexe)", english: "closed 'oh' sound", note: "hôtel (hotel)" },
        { french: "ù (accent grave)", english: "same sound as 'u', distinguishes words", note: "où (where) vs ou (or)" },
        { french: "û (accent circonflexe)", english: "same as 'u', slightly longer", note: "sûr (sure)" },
        { french: "ç (cédille)", english: "makes 'c' soft, like 's'", note: "français (French)" },
      ],
    },
    listen: {
      items: [
        { french: "café", hint: "é is closed and short — like 'ay' with no glide." },
        { french: "mère", hint: "è is open — closer to the 'e' in 'bed'." },
        { french: "où", hint: "The accent here just tells you this means 'where', not 'or'." },
        { french: "français", hint: "ç sounds like 's' — say 'frahn-say', not 'frahn-kay'." },
      ],
    },
    review: {
      summaryPoints: [
        "é is closed ('ay'); è and ê are open ('eh').",
        "à, ù mainly distinguish words that would otherwise be spelled the same.",
        "ç softens 'c' into an 's' sound before a, o, or u.",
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
        prompt: "What does the cédille (ç) do to the letter C?",
        options: [
          { id: "a", text: "Makes it silent" },
          { id: "b", text: "Makes it sound like 's'" },
          { id: "c", text: "Makes it sound like 'k'" },
          { id: "d", text: "Doubles the sound" },
        ],
        correctOptionId: "b",
      },
    },
    {
      type: "matching",
      xpValue: 10,
      content: {
        type: "matching",
        pairs: [
          { left: "é", right: "closed 'ay' sound" },
          { left: "è", right: "open 'eh' sound" },
          { left: "ç", right: "soft 's' sound" },
          { left: "ù", right: "distinguishes 'where' from 'or'" },
        ],
      },
    },
  ],
  testExercises: [
    {
      type: "multipleChoice",
      xpValue: 5,
      content: {
        type: "multipleChoice",
        prompt: "'à' and 'a' are different words. What does 'à' mean?",
        options: [
          { id: "a", text: "has" },
          { id: "b", text: "to / at" },
          { id: "c", text: "and" },
          { id: "d", text: "the" },
        ],
        correctOptionId: "b",
      },
    },
  ],
};
