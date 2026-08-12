import type { ExerciseContent } from "@convex/content/curriculum/types";
import { Fragment } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Content = Extract<ExerciseContent, { type: "fillBlank" }>;

export function FillBlankExercise({
  content,
  values,
  onChange,
  checked,
}: {
  content: Content;
  values: string[];
  onChange: (values: string[]) => void;
  checked: boolean;
}) {
  function setBlank(index: number, text: string) {
    const next = [...values];
    next[index] = text;
    onChange(next);
  }

  function isBlankCorrect(index: number) {
    const accepted = content.blanks[index]?.acceptedAnswers ?? [];
    const given = (values[index] ?? "").trim().toLowerCase();
    return accepted.some((a) => a.trim().toLowerCase() === given);
  }

  return (
    <div>
      <p className="mb-4 flex flex-wrap items-center gap-2 text-lg font-medium leading-relaxed">
        {content.sentenceParts.map((part, i) => (
          <Fragment key={i}>
            <span>{part}</span>
            {i < content.blanks.length &&
              (content.wordBank ? (
                <span
                  className={cn(
                    "inline-flex min-w-16 items-center justify-center rounded-md border px-2 py-1 text-base",
                    checked
                      ? isBlankCorrect(i)
                        ? "border-success bg-success/10"
                        : "border-destructive bg-destructive/10"
                      : "border-dashed border-muted-foreground/40 bg-muted/50",
                  )}
                >
                  {values[i] || "   "}
                </span>
              ) : (
                <Input
                  value={values[i] ?? ""}
                  onChange={(e) => setBlank(i, e.target.value)}
                  disabled={checked}
                  className={cn(
                    "inline-block h-8 w-32",
                    checked && (isBlankCorrect(i) ? "border-success" : "border-destructive"),
                  )}
                />
              ))}
          </Fragment>
        ))}
      </p>

      {content.wordBank && (
        <div className="flex flex-wrap gap-2">
          {content.wordBank.map((word) => (
            <button
              key={word}
              type="button"
              disabled={checked}
              onClick={() => setBlank(0, word)}
              className={cn(
                "rounded-md border border-border px-3 py-1.5 text-sm transition-colors hover:border-muted-foreground/40 disabled:pointer-events-none",
                values[0] === word && "border-primary bg-accent",
              )}
            >
              {word}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
