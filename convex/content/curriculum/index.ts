import { CourseAuthoring } from "./types";
import { level0GettingStarted } from "./levels/level0GettingStarted";
import { level1FirstWords } from "./levels/level1FirstWords";

export const frenchBeginnerCourse: CourseAuthoring = {
  slug: "french-beginner",
  title: "French for Beginners",
  sourceLanguage: "en",
  targetLanguage: "fr",
  description:
    "A structured path from your first French sounds to real conversations, built for absolute beginners.",
  levels: [level0GettingStarted, level1FirstWords],
};
