import { LevelAuthoring } from "../types";
import { alphabet } from "../lessons/alphabet";
import { vowels } from "../lessons/vowels";
import { accents } from "../lessons/accents";
import { commonSounds } from "../lessons/commonSounds";

export const level0GettingStarted: LevelAuthoring = {
  slug: "getting-started",
  title: "Getting Started",
  description: "Understand what French is and become comfortable with its basic sounds.",
  order: 0,
  modules: [
    {
      slug: "alphabet",
      title: "French Alphabet",
      description: "Learn the 26 letters and how their names are pronounced in French.",
      order: 0,
      lessons: [alphabet],
    },
    {
      slug: "vowels",
      title: "French Vowels",
      description: "Learn how French vowels differ from English vowels.",
      order: 1,
      lessons: [vowels],
    },
    {
      slug: "accents",
      title: "French Accents",
      description: "Learn what each accent mark does and when you'll see it.",
      order: 2,
      lessons: [accents],
    },
    {
      slug: "common-sounds",
      title: "Common French Sounds",
      description: "Learn letter combinations like CH, GN, and nasal sounds.",
      order: 3,
      lessons: [commonSounds],
    },
  ],
};
