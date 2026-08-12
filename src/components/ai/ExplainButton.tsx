"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UsageMeter } from "./UsageMeter";

export function ExplainButton({ lessonId }: { lessonId: string }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleAsk() {
    if (!question.trim()) return;
    setStatus("loading");
    setAnswer(null);
    try {
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, question }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(res.status === 429 ? "You've reached today's AI limit." : body.error || "Something went wrong.");
        setStatus("error");
        return;
      }
      const data = await res.json();
      setAnswer(data.answer);
      setStatus("idle");
    } catch {
      setErrorMessage("Something went wrong.");
      setStatus("error");
    }
  }

  if (!open) {
    return (
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Sparkles data-icon="inline-start" className="size-3.5" aria-hidden="true" />
        Ask AI to explain
      </Button>
    );
  }

  return (
    <div className="rounded-lg border border-border p-3.5">
      <p className="text-sm font-medium">Ask about this lesson</p>
      <div className="mt-2 flex gap-2">
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. What does bonjour mean?"
          onKeyDown={(e) => e.key === "Enter" && handleAsk()}
        />
        <Button onClick={handleAsk} disabled={status === "loading" || !question.trim()}>
          {status === "loading" ? "Asking..." : "Ask"}
        </Button>
      </div>

      {answer && <p className="mt-3 text-sm text-muted-foreground">{answer}</p>}
      {status === "error" && <p className="mt-3 text-sm text-destructive">{errorMessage}</p>}

      <div className="mt-2">
        <UsageMeter functionType="explain" />
      </div>
    </div>
  );
}
