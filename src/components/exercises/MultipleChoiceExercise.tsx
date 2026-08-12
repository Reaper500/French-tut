import type { ExerciseContent } from "@convex/content/curriculum/types";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";

type Content = Extract<ExerciseContent, { type: "multipleChoice" }>;

export function MultipleChoiceExercise({
  content,
  value,
  onChange,
  checked,
}: {
  content: Content;
  value: string | null;
  onChange: (optionId: string) => void;
  checked: boolean;
}) {
  return (
    <div>
      <p className="mb-4 text-lg font-medium">{content.prompt}</p>
      <div className="grid gap-2.5" role="radiogroup" aria-label={content.prompt}>
        {content.options.map((option) => {
          const isSelected = value === option.id;
          const isCorrectOption = option.id === content.correctOptionId;
          const showCorrect = checked && isCorrectOption;
          const showIncorrect = checked && isSelected && !isCorrectOption;

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={checked}
              onClick={() => onChange(option.id)}
              className={cn(
                "flex items-center justify-between rounded-lg border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default",
                showCorrect && "border-success bg-success/10",
                showIncorrect && "border-destructive bg-destructive/10",
                !checked && isSelected && "border-primary bg-accent",
                !checked && !isSelected && "border-border hover:border-muted-foreground/40",
                checked && !showCorrect && !showIncorrect && "opacity-60",
              )}
            >
              <span>{option.text}</span>
              {showCorrect && <Check className="size-4 text-success" aria-hidden="true" />}
              {showIncorrect && <X className="size-4 text-destructive" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
