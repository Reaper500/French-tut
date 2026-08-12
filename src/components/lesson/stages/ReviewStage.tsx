import type { ExerciseDoc } from "@/components/exercises/ExerciseRenderer";
import type { ExerciseResult } from "./PracticeStage";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

function promptFor(exercise: ExerciseDoc): string {
  const c = exercise.content;
  switch (c.type) {
    case "multipleChoice":
      return c.prompt;
    case "translation":
      return c.sourceText;
    case "fillBlank":
      return c.sentenceParts.join(" ___ ");
    case "wordOrdering":
      return c.translation ?? c.words.join(" ");
    case "matching":
      return "Matching";
  }
}

export function ReviewStage({
  exercises,
  results,
  onNext,
}: {
  exercises: ExerciseDoc[];
  results: ExerciseResult[];
  onNext: () => void;
}) {
  const correctCount = results.filter((r) => r.isCorrect).length;
  const total = results.length;
  const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight">Review</h2>
      <p className="mt-1 text-muted-foreground">
        You got {correctCount} out of {total} correct ({scorePercent}%).
      </p>

      <div className="mt-5 space-y-2">
        {results.map((result, i) => {
          const exercise = exercises.find((e) => e._id === result.exerciseId);
          if (!exercise) return null;
          return (
            <div key={i} className="flex items-start gap-2.5 rounded-lg border border-border p-3 text-sm">
              {result.isCorrect ? (
                <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              ) : (
                <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
              )}
              <span>{promptFor(exercise)}</span>
            </div>
          );
        })}
      </div>

      <Button size="lg" className="mt-6" onClick={onNext}>
        Continue
      </Button>
    </div>
  );
}
