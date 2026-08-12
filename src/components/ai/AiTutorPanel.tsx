"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Id } from "@convex/_generated/dataModel";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send } from "lucide-react";
import { UsageMeter } from "./UsageMeter";
import { cn } from "@/lib/utils";

export function AiTutorPanel({ lessonId }: { lessonId: string }) {
  const [open, setOpen] = useState(false);
  const conversation = useQuery(
    api.ai.conversations.getConversationForLesson,
    open ? { lessonId: lessonId as Id<"lessons"> } : "skip",
  );
  const messages = useQuery(
    api.ai.messages.listMessages,
    conversation ? { conversationId: conversation._id } : "skip",
  );

  const [draft, setDraft] = useState("");
  const [pendingUser, setPendingUser] = useState<string | null>(null);
  const [streamingText, setStreamingText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const sentAtCount = useRef(0);

  // Once the reactive query reflects both the user + assistant messages we
  // just sent, drop the optimistic/streaming copies to avoid a duplicate flash.
  useEffect(() => {
    if (!isSending && messages && messages.length >= sentAtCount.current + 2) {
      setPendingUser(null);
      setStreamingText("");
    }
  }, [messages, isSending]);

  async function handleSend() {
    const text = draft.trim();
    if (!text || isSending) return;
    setDraft("");
    setPendingUser(text);
    setStreamingText("");
    setErrorMessage("");
    setIsSending(true);
    sentAtCount.current = messages?.length ?? 0;

    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, message: text }),
      });
      if (!res.ok || !res.body) {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(
          res.status === 429 ? "You've reached today's AI limit." : body.error || "Something went wrong.",
        );
        setPendingUser(null);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setStreamingText(accumulated);
      }
      if (!accumulated) {
        setErrorMessage("The tutor didn't respond — please try again.");
        setPendingUser(null);
      }
    } catch {
      setErrorMessage("Something went wrong.");
      setPendingUser(null);
      setStreamingText("");
    } finally {
      setIsSending(false);
    }
  }

  const displayMessages = [
    ...(messages ?? []),
    ...(pendingUser ? [{ _id: "pending-user", role: "user" as const, content: pendingUser }] : []),
    ...(streamingText ? [{ _id: "pending-assistant", role: "assistant" as const, content: streamingText }] : []),
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        <MessageCircle data-icon="inline-start" className="size-3.5" aria-hidden="true" />
        AI tutor
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>AI tutor</DialogTitle>
        </DialogHeader>

        <div className="flex max-h-96 flex-col gap-3 overflow-y-auto py-1">
          {displayMessages.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Ask a question or try a sentence in French — I&apos;ll keep it to what you&apos;ve learned so far.
            </p>
          )}
          {displayMessages.map((m) => (
            <div
              key={m._id}
              className={cn(
                "max-w-[85%] rounded-lg px-3 py-2 text-sm",
                m.role === "user" ? "self-end bg-primary text-primary-foreground" : "self-start bg-muted",
              )}
            >
              {m.content}
            </div>
          ))}
        </div>

        {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}

        <div className="flex gap-2">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type in English or French..."
            disabled={isSending}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <Button size="icon" onClick={handleSend} disabled={isSending || !draft.trim()} aria-label="Send">
            <Send className="size-4" aria-hidden="true" />
          </Button>
        </div>
        <UsageMeter functionType="tutor" />
      </DialogContent>
    </Dialog>
  );
}
