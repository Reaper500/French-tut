import { LessonAuthoring } from "../types";

export const alphabet: LessonAuthoring = {
  slug: "alphabet",
  title: "The French Alphabet",
  order: 0,
  estimatedMinutes: 8,
  content: {
    learn: {
      title: "The French Alphabet",
      blocks: [
        {
          heading: "Same letters, different sounds",
          body: "French uses the same 26 letters as English, A to Z. What changes is how each letter is named out loud — many French letter names sound quite different from their English counterparts.",
        },
        {
          heading: "Why this matters first",
          body: "You'll use letter names to spell your name, ask someone to repeat a word, or read out an email address. Getting comfortable with them now makes everything after this easier.",
        },
      ],
      commonMistake:
        "Nigerian/English speakers often read French letters with English sounds — for example saying 'gee' for G instead of the French 'jhay'. Try to unlearn the English letter sound as you go.",
    },
    see: {
      items: [
        { french: "A", english: "ah" },
        { french: "B", english: "bay" },
        { french: "C", english: "say" },
        { french: "D", english: "day" },
        { french: "E", english: "euh" },
        { french: "F", english: "eff" },
        { french: "G", english: "jhay" },
        { french: "H", english: "ash" },
        { french: "I", english: "ee" },
        { french: "J", english: "jhee" },
        { french: "K", english: "kah" },
        { french: "L", english: "ell" },
        { french: "M", english: "emm" },
        { french: "N", english: "enn" },
        { french: "O", english: "oh" },
        { french: "P", english: "pay" },
        { french: "Q", english: "koo" },
        { french: "R", english: "air" },
        { french: "S", english: "ess" },
        { french: "T", english: "tay" },
        { french: "U", english: "ew" },
        { french: "V", english: "vay" },
        { french: "W", english: "doo-bluh-vay" },
        { french: "X", english: "eeks" },
        { french: "Y", english: "ee-grek" },
        { french: "Z", english: "zed" },
      ],
    },
    listen: {
      items: [
        { french: "E", hint: "A short, relaxed 'euh' — lips loose, not stretched like English 'ee'." },
        { french: "G", hint: "Starts further back in the throat than English G — closer to 'jh'." },
        { french: "H", hint: "Named 'ash', but H itself is silent in French words." },
        { french: "J", hint: "Softer than English J — like the 's' in 'measure'." },
        { french: "R", hint: "A gentle rasp at the back of the throat, not rolled on the tongue." },
        { french: "U", hint: "Round your lips as if saying 'oo', but say 'ee' — a sound with no English equivalent." },
      ],
    },
    review: {
      summaryPoints: [
        "French uses the same 26 letters as English.",
        "Most letter names differ from English — E, G, H, J, R, and U are the easiest to mix up.",
        "You'll use these names to spell words out loud.",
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
        prompt: "How do you say the letter 'G' in French?",
        options: [
          { id: "a", text: "gee" },
          { id: "b", text: "jhay" },
          { id: "c", text: "gah" },
          { id: "d", text: "jhee" },
        ],
        correctOptionId: "b",
        explanation: "G is pronounced 'jhay' in French — softer and further back than the English G.",
      },
    },
    {
      type: "matching",
      xpValue: 10,
      content: {
        type: "matching",
        pairs: [
          { left: "A", right: "ah" },
          { left: "H", right: "ash" },
          { left: "R", right: "air" },
          { left: "U", right: "ew" },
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
        prompt: "Which letter is named 'ess' in French?",
        options: [
          { id: "a", text: "Z" },
          { id: "b", text: "C" },
          { id: "c", text: "S" },
          { id: "d", text: "X" },
        ],
        correctOptionId: "c",
      },
    },
    {
      type: "matching",
      xpValue: 10,
      content: {
        type: "matching",
        pairs: [
          { left: "J", right: "jhee" },
          { left: "W", right: "doo-bluh-vay" },
          { left: "Y", right: "ee-grek" },
          { left: "Q", right: "koo" },
        ],
      },
    },
  ],
};
