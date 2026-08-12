"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UsageMeter } from "./UsageMeter";

export function CorrectMyAnswer({ lessonId, sentence }: { lessonId: string; sentence: string }) {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleClick() {
    setStatus("loading");
    try {
      const res = await fetch("/api/ai/correct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, sentence }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(res.status === 429 ? "You've reached today's AI limit." : body.error || "Something went wrong.");
        setStatus("error");
        return;
      }
      const data = await res.json();
      setFeedback(data.feedback);
      setStatus("idle");
    } catch {
      setErrorMessage("Something went wrong.");
      setStatus("error");
    }
  }

  if (feedback) {
    return <p className="mt-2 text-sm text-foreground/80">{feedback}</p>;
  }

  return (
    <div className="mt-2">
      <Button variant="outline" size="sm" onClick={handleClick} disabled={status === "loading"}>
        <Sparkles data-icon="inline-start" className="size-3.5" aria-hidden="true" />
        {status === "loading" ? "Checking..." : "Ask AI to explain my mistake"}
      </Button>
      {status === "error" && <p className="mt-2 text-sm text-destructive">{errorMessage}</p>}
      <div className="mt-1.5">
        <UsageMeter functionType="correct" />
      </div>
    </div>
  );
}
