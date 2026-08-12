"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { useRouter } from "next/navigation";
import { api } from "@convex/_generated/api";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
  description?: string;
}

const LEVEL_OPTIONS: Option[] = [
  { value: "complete_beginner", label: "Complete beginner", description: "I know nothing about French yet" },
  { value: "beginner", label: "Beginner", description: "I know a few words or phrases" },
  { value: "intermediate", label: "Intermediate", description: "I can form basic sentences" },
  { value: "advanced", label: "Advanced", description: "I can hold simple conversations" },
];

const GOAL_OPTIONS: Option[] = [
  { value: "school_exams", label: "School / exams" },
  { value: "travel", label: "Travel" },
  { value: "work", label: "Work" },
  { value: "business", label: "Business" },
  { value: "relocation", label: "Relocation" },
  { value: "personal_interest", label: "Personal interest" },
  { value: "conversation", label: "Conversation" },
];

const TIME_OPTIONS: Option[] = [
  { value: "5", label: "5 minutes", description: "Just the basics" },
  { value: "10", label: "10 minutes", description: "A steady habit" },
  { value: "20", label: "20 minutes", description: "Solid daily progress" },
  { value: "30", label: "30+ minutes", description: "Serious commitment" },
];

const STEPS = [
  { key: "level", title: "What is your French level?", options: LEVEL_OPTIONS },
  { key: "goal", title: "Why are you learning French?", options: GOAL_OPTIONS },
  { key: "dailyGoalMinutes", title: "How much time can you learn each day?", options: TIME_OPTIONS },
] as const;

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const completeOnboarding = useMutation(api.users.completeOnboarding);
  const router = useRouter();

  const current = STEPS[step];
  const selected = answers[current.key];
  const isLastStep = step === STEPS.length - 1;

  async function handleContinue() {
    if (!selected) return;

    if (!isLastStep) {
      setStep((s) => s + 1);
      return;
    }

    setSubmitting(true);
    try {
      await completeOnboarding({
        level: answers.level,
        goal: answers.goal,
        dailyGoalMinutes: Number(answers.dailyGoalMinutes),
      });
      router.replace("/dashboard");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <div className="mb-8 flex items-center gap-1.5" aria-hidden="true">
        {STEPS.map((s, i) => (
          <div
            key={s.key}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              i <= step ? "bg-primary" : "bg-muted",
            )}
          />
        ))}
      </div>

      <p className="mb-2 text-sm font-medium text-muted-foreground">
        Step {step + 1} of {STEPS.length}
      </p>
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-balance">{current.title}</h1>

      <div className="mb-8 grid gap-2.5" role="radiogroup" aria-label={current.title}>
        {current.options.map((option) => {
          const isSelected = selected === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setAnswers((a) => ({ ...a, [current.key]: option.value }))}
              className={cn(
                "rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isSelected
                  ? "border-primary bg-accent"
                  : "border-border hover:border-muted-foreground/40",
              )}
            >
              <p className="font-medium">{option.label}</p>
              {option.description && (
                <p className="mt-0.5 text-sm text-muted-foreground">{option.description}</p>
              )}
            </button>
          );
        })}
      </div>

      <Button size="lg" disabled={!selected || submitting} onClick={handleContinue}>
        {isLastStep ? (submitting ? "Setting up..." : "Start learning") : "Continue"}
      </Button>
    </div>
  );
}
