import { LessonAuthoring } from "../types";

export const commonSounds: LessonAuthoring = {
  slug: "common-sounds",
  title: "Common French Sounds",
  order: 3,
  estimatedMinutes: 10,
  content: {
    learn: {
      title: "Common French Sounds",
      blocks: [
        {
          heading: "Letter combinations with their own sound",
          body: "Beyond single letters, French has combinations that always sound a specific way. Once you recognize them, you can pronounce words you've never seen before.",
        },
        {
          heading: "Nasal sounds",
          body: "AN, EN, ON, and IN are 'nasal' — the sound comes partly through your nose, and the N is not fully pronounced as a separate consonant.",
        },
      ],
      commonMistake:
        "Don't pronounce the N in AN, EN, ON, IN the way you would in English — it colors the vowel instead of being a separate sound.",
    },
    see: {
      items: [
        { french: "CH", english: "like 'sh' in 'shoe'", note: "chat (cat)" },
        { french: "OU", english: "like 'oo' in 'food'", note: "vous (you)" },
        { french: "GN", english: "like 'ny' in 'canyon'", note: "montagne (mountain)" },
        { french: "ILL", english: "like 'y' in 'yes'", note: "famille (family)" },
        { french: "ER (word ending)", english: "like 'ay' in 'day'", note: "parler (to speak)" },
        { french: "EZ (word ending)", english: "like 'ay' in 'day'", note: "vous parlez (you speak)" },
        { french: "AN / EN", english: "nasal 'ahn'", note: "France, comment (how)" },
        { french: "ON", english: "nasal 'ohn'", note: "bonjour (hello)" },
        { french: "IN", english: "nasal 'an' (like 'and' without the d)", note: "vin (wine)" },
      ],
    },
    listen: {
      items: [
        { french: "chat", hint: "CH is always 'sh' — never 'ch' like in 'chair'." },
        { french: "bonjour", hint: "ON is nasal — let the sound come through your nose, don't say the N." },
        { french: "vin", hint: "IN is nasal too — close to English 'an' without touching the tongue to the roof of the mouth." },
        { french: "famille", hint: "ILL sounds like 'y' — 'fah-mee-yuh', not 'fah-mill'." },
      ],
    },
    review: {
      summaryPoints: [
        "CH = 'sh', GN = 'ny', ILL = 'y'.",
        "Word-ending ER and EZ both sound like 'ay'.",
        "AN, EN, ON, IN are nasal — the N colors the vowel instead of being pronounced separately.",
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
        prompt: "How does 'CH' sound in French, as in 'chat'?",
        options: [
          { id: "a", text: "Like 'ch' in 'chair'" },
          { id: "b", text: "Like 'sh' in 'shoe'" },
          { id: "c", text: "Like 'k'" },
          { id: "d", text: "Silent" },
        ],
        correctOptionId: "b",
      },
    },
    {
      type: "multipleChoice",
      xpValue: 5,
      content: {
        type: "multipleChoice",
        prompt: "Which word ends with a nasal sound?",
        options: [
          { id: "a", text: "vin" },
          { id: "b", text: "chat" },
          { id: "c", text: "café" },
          { id: "d", text: "stylo" },
        ],
        correctOptionId: "a",
        explanation: "'vin' ends in IN, a nasal sound.",
      },
    },
  ],
  testExercises: [
    {
      type: "matching",
      xpValue: 10,
      content: {
        type: "matching",
        pairs: [
          { left: "CH", right: "'sh' sound" },
          { left: "GN", right: "'ny' sound" },
          { left: "ILL", right: "'y' sound" },
          { left: "ON", right: "nasal 'ohn'" },
        ],
      },
    },
  ],
};
