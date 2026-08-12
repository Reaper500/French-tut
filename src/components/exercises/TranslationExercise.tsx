import type { ExerciseContent } from "@convex/content/curriculum/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Content = Extract<ExerciseContent, { type: "translation" }>;

export function TranslationExercise({
  content,
  value,
  onChange,
  checked,
  isCorrect,
}: {
  content: Content;
  value: string;
  onChange: (text: string) => void;
  checked: boolean;
  isCorrect: boolean;
}) {
  return (
    <div>
      <p className="mb-1 text-sm font-medium text-muted-foreground">
        {content.direction === "en-fr" ? "Translate to French" : "Translate to English"}
      </p>
      <p className="mb-4 text-lg font-medium">{content.sourceText}</p>

      <Label htmlFor="translation-input" className="sr-only">
        Your translation
      </Label>
      <Input
        id="translation-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={checked}
        placeholder="Type your answer"
        autoComplete="off"
        className={cn(
          checked && isCorrect && "border-success",
          checked && !isCorrect && "border-destructive",
        )}
      />
      {checked && !isCorrect && (
        <p className="mt-2 text-sm text-muted-foreground">
          Correct answer: <span className="font-medium text-foreground">{content.acceptedAnswers[0]}</span>
        </p>
      )}
    </div>
  );
}
