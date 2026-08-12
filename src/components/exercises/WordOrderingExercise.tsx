import type { ExerciseContent } from "@convex/content/curriculum/types";
import { cn } from "@/lib/utils";

type Content = Extract<ExerciseContent, { type: "wordOrdering" }>;

export function WordOrderingExercise({
  content,
  order,
  onChange,
  checked,
  isCorrect,
}: {
  content: Content;
  order: number[];
  onChange: (order: number[]) => void;
  checked: boolean;
  isCorrect: boolean;
}) {
  const available = content.words.map((_, i) => i).filter((i) => !order.includes(i));

  function place(index: number) {
    if (checked) return;
    onChange([...order, index]);
  }

  function removeAt(position: number) {
    if (checked) return;
    onChange(order.filter((_, i) => i !== position));
  }

  return (
    <div>
      {content.translation && (
        <p className="mb-1 text-sm font-medium text-muted-foreground">{content.translation}</p>
      )}
      <p className="mb-4 text-sm text-muted-foreground">Tap the words in the right order.</p>

      <div
        className={cn(
          "mb-4 flex min-h-12 flex-wrap items-center gap-2 rounded-lg border border-dashed p-3",
          checked && (isCorrect ? "border-success bg-success/10" : "border-destructive bg-destructive/10"),
        )}
      >
        {order.length === 0 && <span className="text-sm text-muted-foreground">Your sentence...</span>}
        {order.map((wordIndex, position) => (
          <button
            key={position}
            type="button"
            disabled={checked}
            onClick={() => removeAt(position)}
            className="rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium disabled:pointer-events-none"
          >
            {content.words[wordIndex]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {available.map((wordIndex) => (
          <button
            key={wordIndex}
            type="button"
            disabled={checked}
            onClick={() => place(wordIndex)}
            className="rounded-md border border-border px-3 py-1.5 text-sm transition-colors hover:border-muted-foreground/40 disabled:pointer-events-none disabled:opacity-50"
          >
            {content.words[wordIndex]}
          </button>
        ))}
      </div>
    </div>
  );
}
