import { LessonAuthoring } from "../types";

export const introductions: LessonAuthoring = {
  slug: "introductions",
  title: "Introductions",
  order: 1,
  estimatedMinutes: 12,
  content: {
    learn: {
      title: "Introductions",
      blocks: [
        {
          heading: "Talking about yourself",
          body: "With a few fixed phrases, you can already say your name, where you're from, where you live, and your age. You don't need to understand French grammar yet — just recognize each phrase as a whole unit.",
        },
        {
          heading: "The phrases",
          body: "Je m'appelle... (My name is...) · Je suis... (I am...) · J'habite... (I live...) · Je viens de... (I come from...) · J'ai ... ans (I am ... years old).",
        },
      ],
      commonMistake:
        "'J'ai 20 ans' literally means 'I have 20 years' — don't translate word for word as 'I am 20 years', French uses 'have' (avoir) for age, not 'be'.",
    },
    see: {
      items: [
        { french: "Je m'appelle David.", english: "My name is David." },
        { french: "Je suis étudiant.", english: "I am a student." },
        { french: "J'habite à Lagos.", english: "I live in Lagos." },
        { french: "Je viens du Nigeria.", english: "I come from Nigeria." },
        { french: "J'ai vingt ans.", english: "I am twenty years old." },
      ],
    },
    listen: {
      items: [
        { french: "Je m'appelle", hint: "'zhuh mah-PELL' — flows as almost one word." },
        { french: "Je viens de", hint: "'zhuh vee-AHN duh' — VIENS has a nasal ending." },
        { french: "J'ai vingt ans", hint: "'zhay van tahn' — VINGT and ANS blend together." },
      ],
    },
    review: {
      summaryPoints: [
        "Je m'appelle, Je suis, J'habite, Je viens de, J'ai ... ans are fixed phrases you can use immediately.",
        "Age uses 'J'ai ... ans' — literally 'I have ... years'.",
      ],
    },
  },
  vocabulary: [
    { french: "Je m'appelle", english: "My name is" },
    { french: "Je suis", english: "I am" },
    { french: "J'habite", english: "I live" },
    { french: "Je viens de", english: "I come from" },
    { french: "J'ai ... ans", english: "I am ... years old" },
  ],
  practiceExercises: [
    {
      type: "matching",
      xpValue: 10,
      content: {
        type: "matching",
        pairs: [
          { left: "Je m'appelle", right: "My name is" },
          { left: "Je suis", right: "I am" },
          { left: "J'habite", right: "I live" },
          { left: "Je viens de", right: "I come from" },
        ],
      },
    },
    {
      type: "fillBlank",
      xpValue: 10,
      content: {
        type: "fillBlank",
        sentenceParts: ["Je ", " du Nigeria."],
        blanks: [{ acceptedAnswers: ["viens de", "viens"] }],
        wordBank: ["viens de", "suis", "habite"],
      },
    },
  ],
  testExercises: [
    {
      type: "wordOrdering",
      xpValue: 10,
      content: {
        type: "wordOrdering",
        words: ["étudiant.", "suis", "Je"],
        correctOrder: [2, 1, 0],
        translation: "I am a student.",
      },
    },
    {
      type: "translation",
      xpValue: 10,
      content: {
        type: "translation",
        prompt: "Translate to French",
        direction: "en-fr",
        sourceText: "I live in Lagos.",
        acceptedAnswers: ["J'habite à Lagos.", "J'habite à Lagos", "j'habite à lagos"],
      },
    },
  ],
};
