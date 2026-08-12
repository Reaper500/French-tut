import { useMemo, useState } from "react";
import type { ExerciseContent } from "@convex/content/curriculum/types";
import { cn } from "@/lib/utils";

type Content = Extract<ExerciseContent, { type: "matching" }>;

function shuffledRights(pairs: Content["pairs"]) {
  const rights = pairs.map((p) => p.right);
  for (let i = rights.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rights[i], rights[j]] = [rights[j], rights[i]];
  }
  return rights;
}

export function MatchingExercise({
  content,
  pairs,
  onChange,
  checked,
}: {
  content: Content;
  pairs: { left: string; right: string }[];
  onChange: (pairs: { left: string; right: string }[]) => void;
  checked: boolean;
}) {
  const rightOptions = useMemo(() => shuffledRights(content.pairs), [content]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);

  const matchedRights = new Set(pairs.map((p) => p.right));

  function selectLeft(left: string) {
    if (checked) return;
    if (pairs.some((p) => p.left === left)) {
      // unmatch
      onChange(pairs.filter((p) => p.left !== left));
      return;
    }
    setSelectedLeft(left);
  }

  function selectRight(right: string) {
    if (checked || matchedRights.has(right) || !selectedLeft) return;
    onChange([...pairs.filter((p) => p.left !== selectedLeft), { left: selectedLeft, right }]);
    setSelectedLeft(null);
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="space-y-2">
        {content.pairs.map(({ left }) => {
          const match = pairs.find((p) => p.left === left);
          const correctRight = content.pairs.find((p) => p.left === left)?.right;
          const isCorrect = checked && match?.right === correctRight;
          const isIncorrect = checked && match && match.right !== correctRight;
          return (
            <button
              key={left}
              type="button"
              disabled={checked}
              onClick={() => selectLeft(left)}
              className={cn(
                "w-full rounded-lg border p-3 text-left text-sm transition-colors disabled:pointer-events-none",
                selectedLeft === left && "border-primary bg-accent",
                match && !checked && "border-muted-foreground/40 bg-muted/50",
                isCorrect && "border-success bg-success/10",
                isIncorrect && "border-destructive bg-destructive/10",
                !match && selectedLeft !== left && "border-border",
              )}
            >
              <div className="font-medium">{left}</div>
              {match && <div className="text-muted-foreground">{match.right}</div>}
            </button>
          );
        })}
      </div>

      <div className="space-y-2">
        {rightOptions.map((right) => (
          <button
            key={right}
            type="button"
            disabled={checked || matchedRights.has(right)}
            onClick={() => selectRight(right)}
            className={cn(
              "w-full rounded-lg border border-border p-3 text-left text-sm transition-colors hover:border-muted-foreground/40 disabled:pointer-events-none",
              matchedRights.has(right) && "opacity-40",
            )}
          >
            {right}
          </button>
        ))}
      </div>
    </div>
  );
}
