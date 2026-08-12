import type { LearnContent } from "@convex/content/curriculum/types";
import { Button } from "@/components/ui/button";
import { Lightbulb } from "lucide-react";
import { ExplainButton } from "@/components/ai/ExplainButton";

export function LearnStage({
  content,
  lessonId,
  onNext,
}: {
  content: LearnContent;
  lessonId: string;
  onNext: () => void;
}) {
  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight">{content.title}</h2>
      <div className="mt-4 space-y-4">
        {content.blocks.map((block, i) => (
          <div key={i}>
            {block.heading && <p className="font-medium">{block.heading}</p>}
            <p className="mt-1 text-muted-foreground leading-relaxed">{block.body}</p>
          </div>
        ))}
      </div>

      {content.commonMistake && (
        <div className="mt-5 flex gap-2.5 rounded-lg border border-border bg-muted/40 p-3.5 text-sm">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="font-medium">Common mistake</p>
            <p className="mt-0.5 text-muted-foreground">{content.commonMistake}</p>
          </div>
        </div>
      )}

      <div className="mt-5">
        <ExplainButton lessonId={lessonId} />
      </div>

      <Button size="lg" className="mt-6" onClick={onNext}>
        Continue
      </Button>
    </div>
  );
}
