import type { ExerciseContent } from "@convex/content/curriculum/types";

function normalize(text: string): string {
  return text.trim().toLowerCase().replace(/[.,!?;:]+$/g, "");
}

/** User-submitted answer shapes, one per exercise type. */
export type ExerciseAnswer =
  | { type: "multipleChoice"; optionId: string }
  | { type: "translation"; text: string }
  | { type: "fillBlank"; values: string[] }
  | { type: "wordOrdering"; order: number[] }
  | { type: "matching"; pairs: { left: string; right: string }[] };

export function checkAnswer(content: ExerciseContent, answer: ExerciseAnswer): boolean {
  switch (content.type) {
    case "multipleChoice": {
      if (answer.type !== "multipleChoice") return false;
      return answer.optionId === content.correctOptionId;
    }
    case "translation": {
      if (answer.type !== "translation") return false;
      const given = normalize(answer.text);
      return content.acceptedAnswers.some((accepted) => normalize(accepted) === given);
    }
    case "fillBlank": {
      if (answer.type !== "fillBlank") return false;
      if (answer.values.length !== content.blanks.length) return false;
      return content.blanks.every((blank, i) =>
        blank.acceptedAnswers.some((accepted) => normalize(accepted) === normalize(answer.values[i] ?? "")),
      );
    }
    case "wordOrdering": {
      if (answer.type !== "wordOrdering") return false;
      if (answer.order.length !== content.correctOrder.length) return false;
      return answer.order.every((idx, i) => idx === content.correctOrder[i]);
    }
    case "matching": {
      if (answer.type !== "matching") return false;
      if (answer.pairs.length !== content.pairs.length) return false;
      return content.pairs.every((pair) =>
        answer.pairs.some((given) => given.left === pair.left && given.right === pair.right),
      );
    }
  }
}
