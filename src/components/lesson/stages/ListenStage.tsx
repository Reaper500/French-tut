"use client";

import { useState } from "react";
import type { ListenContent } from "@convex/content/curriculum/types";
import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "fr-FR";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export function ListenStage({ content, onNext }: { content: ListenContent; onNext: () => void }) {
  const [supported] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window,
  );

  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight">Listen</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {supported
          ? "Tap the sound icon to hear each one, and read the tip below it."
          : "Your browser doesn't support audio playback here — read the pronunciation tips below."}
      </p>

      <div className="mt-5 space-y-3">
        {content.items.map((item, i) => (
          <div key={i} className="rounded-lg border border-border p-3.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => speak(item.french)}
                disabled={!supported}
                aria-label={`Play pronunciation of ${item.french}`}
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors hover:bg-accent/80 disabled:opacity-40"
              >
                <Volume2 className="size-4" aria-hidden="true" />
              </button>
              <p className="font-medium">{item.french}</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{item.hint}</p>
          </div>
        ))}
      </div>

      <Button size="lg" className="mt-6" onClick={onNext}>
        Continue
      </Button>
    </div>
  );
}
