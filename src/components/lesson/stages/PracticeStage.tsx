"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";
import { ExerciseRenderer, type ExerciseDoc } from "@/components/exercises/ExerciseRenderer";
import { Progress } from "@/components/ui/progress";
import { PracticeGeneratorButton } from "@/components/ai/PracticeGeneratorButton";

export interface ExerciseResult {
  exerciseId: string;
  isCorrect: boolean;
  xpValue: number;
}

export function PracticeStage({
  exercises,
  lessonId,
  title,
  onDone,
}: {
  exercises: ExerciseDoc[];
  lessonId: Id<"lessons">;
  title: string;
  onDone: (results: ExerciseResult[]) => void;
}) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<ExerciseResult[]>([]);
  const recordAttempt = useMutation(api.exerciseAttempts.recordAttempt);
  const [startedAt] = useState(() => Date.now());

  const exercise = exercises[index];

  function handleComplete(isCorrect: boolean, answer: unknown) {
    recordAttempt({
      exerciseId: exercise._id as Id<"exercises">,
      lessonId,
      answer,
      isCorrect,
      timeSpentMs: Date.now() - startedAt,
    });

    const nextResults = [...results, { exerciseId: exercise._id, isCorrect, xpValue: exercise.xpValue }];
    setResults(nextResults);

    if (index + 1 < exercises.length) {
      setIndex(index + 1);
    } else {
      onDone(nextResults);
    }
  }

  if (exercises.length === 0) {
    onDone([]);
    return null;
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
        <span>
          {index + 1} / {exercises.length}
        </span>
      </div>
      <Progress value={((index + (results.length > index ? 1 : 0)) / exercises.length) * 100} className="mb-6" />

      <ExerciseRenderer key={exercise._id} exercise={exercise} lessonId={lessonId} onComplete={handleComplete} />

      {title === "Practice" && <PracticeGeneratorButton lessonId={lessonId} />}
    </div>
  );
}
