"use client";

import { useState } from "react";
import type { ExerciseContent } from "@convex/content/curriculum/types";
import { checkAnswer, type ExerciseAnswer } from "@/lib/exercises/checkAnswer";
import { Button } from "@/components/ui/button";
import { MultipleChoiceExercise } from "./MultipleChoiceExercise";
import { TranslationExercise } from "./TranslationExercise";
import { FillBlankExercise } from "./FillBlankExercise";
import { WordOrderingExercise } from "./WordOrderingExercise";
import { MatchingExercise } from "./MatchingExercise";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CorrectMyAnswer } from "@/components/ai/CorrectMyAnswer";

export interface ExerciseDoc {
  _id: string;
  type: ExerciseContent["type"];
  content: ExerciseContent;
  xpValue: number;
}

export function ExerciseRenderer({
  exercise,
  lessonId,
  onComplete,
}: {
  exercise: ExerciseDoc;
  lessonId?: string;
  onComplete: (isCorrect: boolean, answer: ExerciseAnswer) => void;
}) {
  const content = exercise.content;
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [translationText, setTranslationText] = useState("");
  const [blankValues, setBlankValues] = useState<string[]>([]);
  const [wordOrder, setWordOrder] = useState<number[]>([]);
  const [matchPairs, setMatchPairs] = useState<{ left: string; right: string }[]>([]);

  function currentAnswer(): ExerciseAnswer | null {
    switch (content.type) {
      case "multipleChoice":
        return selectedOptionId ? { type: "multipleChoice", optionId: selectedOptionId } : null;
      case "translation":
        return translationText.trim() ? { type: "translation", text: translationText } : null;
      case "fillBlank":
        return blankValues.some((v) => v?.trim())
          ? { type: "fillBlank", values: blankValues }
          : null;
      case "wordOrdering":
        return wordOrder.length === content.words.length
          ? { type: "wordOrdering", order: wordOrder }
          : null;
      case "matching":
        return matchPairs.length === content.pairs.length
          ? { type: "matching", pairs: matchPairs }
          : null;
    }
  }

  const answer = currentAnswer();
  const canCheck = answer !== null;

  function handleCheck() {
    if (!answer) return;
    const correct = checkAnswer(content, answer);
    setIsCorrect(correct);
    setChecked(true);
  }

  function handleContinue() {
    if (!answer) return;
    onComplete(isCorrect, answer);
  }

  return (
    <div>
      {content.type === "multipleChoice" && (
        <MultipleChoiceExercise
          content={content}
          value={selectedOptionId}
          onChange={setSelectedOptionId}
          checked={checked}
        />
      )}
      {content.type === "translation" && (
        <TranslationExercise
          content={content}
          value={translationText}
          onChange={setTranslationText}
          checked={checked}
          isCorrect={isCorrect}
        />
      )}
      {content.type === "fillBlank" && (
        <FillBlankExercise
          content={content}
          values={blankValues}
          onChange={setBlankValues}
          checked={checked}
        />
      )}
      {content.type === "wordOrdering" && (
        <WordOrderingExercise
          content={content}
          order={wordOrder}
          onChange={setWordOrder}
          checked={checked}
          isCorrect={isCorrect}
        />
      )}
      {content.type === "matching" && (
        <MatchingExercise
          content={content}
          pairs={matchPairs}
          onChange={setMatchPairs}
          checked={checked}
        />
      )}

      {checked && (
        <div
          className={cn(
            "mt-4 flex items-start gap-2 rounded-lg p-3 text-sm",
            isCorrect ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
          )}
        >
          {isCorrect ? <Check className="mt-0.5 size-4 shrink-0" /> : <X className="mt-0.5 size-4 shrink-0" />}
          <div>
            <p className="font-medium">{isCorrect ? "Correct!" : "Not quite."}</p>
            {"explanation" in content && content.explanation && (
              <p className="mt-0.5 text-foreground/80">{content.explanation}</p>
            )}
          </div>
        </div>
      )}

      {checked && !isCorrect && content.type === "translation" && lessonId && (
        <CorrectMyAnswer lessonId={lessonId} sentence={translationText} />
      )}

      <div className="mt-5">
        {!checked ? (
          <Button size="lg" disabled={!canCheck} onClick={handleCheck}>
            Check
          </Button>
        ) : (
          <Button size="lg" onClick={handleContinue}>
            Continue
          </Button>
        )}
      </div>
    </div>
  );
}
