import { LevelAuthoring } from "../types";
import { greetings } from "../lessons/greetings";
import { introductions } from "../lessons/introductions";

export const level1FirstWords: LevelAuthoring = {
  slug: "first-words",
  title: "First Words",
  description: "Build enough vocabulary to start forming meaning.",
  order: 1,
  modules: [
    {
      slug: "greetings",
      title: "Greetings",
      description: "Say hello, goodbye, and please/thank you.",
      order: 0,
      lessons: [greetings],
    },
    {
      slug: "introductions",
      title: "Introductions",
      description: "Say your name, where you're from, and your age.",
      order: 1,
      lessons: [introductions],
    },
  ],
};
