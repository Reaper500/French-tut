export interface RichTextBlock {
  heading?: string;
  body: string;
}

export interface LearnContent {
  title: string;
  blocks: RichTextBlock[];
  commonMistake?: string;
}

export interface SeeItem {
  french: string;
  english: string;
  note?: string;
}

export interface SeeContent {
  items: SeeItem[];
}

export interface ListenItem {
  french: string;
  hint: string;
}

export interface ListenContent {
  items: ListenItem[];
}

export interface ReviewContent {
  summaryPoints: string[];
}

export interface LessonContent {
  learn: LearnContent;
  see: SeeContent;
  listen: ListenContent;
  review: ReviewContent;
}

export type ExerciseContent =
  | {
      type: "multipleChoice";
      prompt: string;
      options: { id: string; text: string }[];
      correctOptionId: string;
      explanation?: string;
    }
  | {
      type: "translation";
      prompt: string;
      direction: "fr-en" | "en-fr";
      sourceText: string;
      acceptedAnswers: string[];
      explanation?: string;
    }
  | {
      type: "fillBlank";
      sentenceParts: string[]; // joined by blanks, length = blanks.length + 1
      blanks: { acceptedAnswers: string[] }[];
      wordBank?: string[];
    }
  | {
      type: "wordOrdering";
      words: string[];
      correctOrder: number[];
      translation?: string;
    }
  | {
      type: "matching";
      pairs: { left: string; right: string }[];
    };

export interface ExerciseAuthoring {
  type: ExerciseContent["type"];
  content: ExerciseContent;
  xpValue: number;
}

export interface VocabularyAuthoring {
  french: string;
  english: string;
  partOfSpeech?: string;
  exampleSentence?: string;
}

export interface LessonAuthoring {
  slug: string;
  title: string;
  order: number;
  estimatedMinutes: number;
  content: LessonContent;
  vocabulary: VocabularyAuthoring[];
  practiceExercises: ExerciseAuthoring[];
  testExercises: ExerciseAuthoring[];
}

export interface ModuleAuthoring {
  slug: string;
  title: string;
  description: string;
  order: number;
  lessons: LessonAuthoring[];
}

export interface LevelAuthoring {
  slug: string;
  title: string;
  description: string;
  order: number;
  modules: ModuleAuthoring[];
}

export interface CourseAuthoring {
  slug: string;
  title: string;
  sourceLanguage: string;
  targetLanguage: string;
  description: string;
  levels: LevelAuthoring[];
}
