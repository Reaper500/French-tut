import type { SeeContent } from "@convex/content/curriculum/types";
import { Button } from "@/components/ui/button";

export function SeeStage({ content, onNext }: { content: SeeContent; onNext: () => void }) {
  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight">In practice</h2>
      <p className="mt-1 text-sm text-muted-foreground">Here&apos;s what you just learned, in context.</p>

      <div className="mt-5 divide-y divide-border rounded-lg border border-border">
        {content.items.map((item, i) => (
          <div key={i} className="flex items-center justify-between gap-4 p-3.5">
            <div>
              <p className="font-medium">{item.french}</p>
              {item.note && <p className="text-xs text-muted-foreground">{item.note}</p>}
            </div>
            <p className="text-muted-foreground">{item.english}</p>
          </div>
        ))}
      </div>

      <Button size="lg" className="mt-6" onClick={onNext}>
        Continue
      </Button>
    </div>
  );
}
