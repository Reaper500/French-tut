import { LessonAuthoring } from "../types";

export const greetings: LessonAuthoring = {
  slug: "greetings",
  title: "Greetings",
  order: 0,
  estimatedMinutes: 10,
  content: {
    learn: {
      title: "Greetings",
      blocks: [
        {
          heading: "Your first real words",
          body: "You now know how French sounds work — time to use that to say actual words. Greetings are the most useful place to start: you'll use them in almost every conversation.",
        },
        {
          heading: "Formal vs. casual",
          body: "'Bonjour' works almost everywhere, at any time before evening. 'Salut' is casual, used with friends. 'Bonsoir' replaces 'Bonjour' once it's evening.",
        },
      ],
      commonMistake:
        "Don't use 'Salut' with someone you don't know well or in a formal setting — it's the equivalent of walking up to a stranger and saying 'hey'.",
    },
    see: {
      items: [
        { french: "Bonjour", english: "Hello / Good day", note: "Use any time before evening" },
        { french: "Bonsoir", english: "Good evening", note: "Use in the evening" },
        { french: "Salut", english: "Hi / Bye (casual)", note: "Friends and peers only" },
        { french: "Au revoir", english: "Goodbye", note: "Standard farewell" },
        { french: "À bientôt", english: "See you soon", note: "Casual farewell" },
        { french: "Merci", english: "Thank you", note: "" },
        { french: "S'il vous plaît", english: "Please (formal)", note: "Literally 'if it pleases you'" },
      ],
    },
    listen: {
      items: [
        { french: "Bonjour", hint: "'bon-ZHOOR' — the ON is nasal, and the R is soft, from the throat." },
        { french: "Merci", hint: "'mair-SEE' — stress falls on the second syllable." },
        { french: "S'il vous plaît", hint: "'seel voo pleh' — said almost as one flowing word." },
      ],
    },
    review: {
      summaryPoints: [
        "Bonjour = daytime hello, Bonsoir = evening hello.",
        "Salut is casual only — save it for friends.",
        "Merci and S'il vous plaît are essential in any interaction.",
      ],
    },
  },
  vocabulary: [
    { french: "Bonjour", english: "Hello / Good day" },
    { french: "Bonsoir", english: "Good evening" },
    { french: "Salut", english: "Hi / Bye (casual)" },
    { french: "Au revoir", english: "Goodbye" },
    { french: "À bientôt", english: "See you soon" },
    { french: "Merci", english: "Thank you" },
    { french: "S'il vous plaît", english: "Please" },
  ],
  practiceExercises: [
    {
      type: "translation",
      xpValue: 10,
      content: {
        type: "translation",
        prompt: "Translate to French",
        direction: "en-fr",
        sourceText: "Thank you",
        acceptedAnswers: ["Merci", "merci"],
      },
    },
    {
      type: "wordOrdering",
      xpValue: 10,
      content: {
        type: "wordOrdering",
        words: ["vous", "plaît", "S'il"],
        correctOrder: [2, 0, 1],
        translation: "Please (formal)",
      },
    },
  ],
  testExercises: [
    {
      type: "multipleChoice",
      xpValue: 5,
      content: {
        type: "multipleChoice",
        prompt: "You're greeting a stranger at 9am. What should you say?",
        options: [
          { id: "a", text: "Salut" },
          { id: "b", text: "Bonsoir" },
          { id: "c", text: "Bonjour" },
          { id: "d", text: "Merci" },
        ],
        correctOptionId: "c",
      },
    },
    {
      type: "translation",
      xpValue: 10,
      content: {
        type: "translation",
        prompt: "Translate to English",
        direction: "fr-en",
        sourceText: "Au revoir",
        acceptedAnswers: ["Goodbye", "goodbye", "bye"],
      },
    },
  ],
};
