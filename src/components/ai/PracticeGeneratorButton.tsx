"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExerciseRenderer, type ExerciseDoc } from "@/components/exercises/ExerciseRenderer";
import { UsageMeter } from "./UsageMeter";

export function PracticeGeneratorButton({ lessonId }: { lessonId: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [generated, setGenerated] = useState<ExerciseDoc | null>(null);
  const [attemptKey, setAttemptKey] = useState(0);

  async function handleGenerate() {
    setStatus("loading");
    setGenerated(null);
    try {
      const res = await fetch("/api/ai/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(
          res.status === 429 ? "You've reached today's AI limit." : body.error || "Something went wrong.",
        );
        setStatus("error");
        return;
      }
      const data = await res.json();
      setGenerated({ _id: `ai-generated-${Date.now()}`, type: "multipleChoice", content: data.exercise, xpValue: 0 });
      setAttemptKey((k) => k + 1);
      setStatus("idle");
    } catch {
      setErrorMessage("Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <div className="mt-6 border-t border-border pt-5">
      {!generated && (
        <>
          <Button variant="outline" size="sm" onClick={handleGenerate} disabled={status === "loading"}>
            <Sparkles data-icon="inline-start" className="size-3.5" aria-hidden="true" />
            {status === "loading" ? "Generating..." : "Generate more practice"}
          </Button>
          {status === "error" && <p className="mt-2 text-sm text-destructive">{errorMessage}</p>}
          <div className="mt-1.5">
            <UsageMeter functionType="practice" />
          </div>
        </>
      )}

      {generated && (
        <div>
          <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Extra AI practice
          </p>
          <ExerciseRenderer key={attemptKey} exercise={generated} onComplete={() => setGenerated(null)} />
        </div>
      )}
    </div>
  );
}
