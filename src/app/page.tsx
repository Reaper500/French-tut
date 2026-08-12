import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import {
  BookOpen,
  MessageCircle,
  Mic,
  TrendingUp,
  ListChecks,
  Ear,
  PenLine,
  MessagesSquare,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

const ICON_CHIP_STYLES = [
  "bg-primary/10 text-primary",
  "bg-warm/15 text-warm",
  "bg-success/10 text-success",
  "bg-accent text-accent-foreground",
];

const ROADMAP = [
  { level: "Level 0", title: "Getting Started", detail: "Alphabet, vowels, accents, and the sounds of French" },
  { level: "Level 1", title: "First Words", detail: "Greetings, introductions, numbers, days, family" },
  { level: "Level 2", title: "Building Sentences", detail: "Pronouns, être / avoir / aller / faire, sentence structure" },
  { level: "Level 3", title: "Basic Grammar", detail: "Gender, articles, adjectives, negation, questions" },
  { level: "Level 4", title: "Everyday French", detail: "Restaurants, airports, directions, shopping, phone calls" },
  { level: "Level 5", title: "Speaking", detail: "AI-guided conversation practice at your level" },
];

const HOW_IT_WORKS = [
  { icon: BookOpen, title: "Learn", detail: "Every lesson introduces one deliberate concept — never a random mix." },
  { icon: Ear, title: "Practice", detail: "Multiple choice, translation, fill-in-the-blank, ordering, and matching." },
  { icon: PenLine, title: "Test & review", detail: "A short check confirms it stuck, then shows exactly what to revisit." },
  { icon: TrendingUp, title: "Track progress", detail: "XP, streaks, and one clear next step — always visible on your dashboard." },
];

const FAQS = [
  {
    q: "Do I need any prior French knowledge?",
    a: "No. The course starts at Level 0 with the alphabet and sounds, assuming zero prior knowledge.",
  },
  {
    q: "How is this different from a generic app?",
    a: "Every lesson has a defined place in a single learning path. Nothing is random, and the AI tutor only ever helps with what you're currently learning.",
  },
  {
    q: "Is the AI tutor always available?",
    a: "The AI tutor is scoped to your current lesson and has fair usage limits so the course stays sustainable to run for everyone.",
  },
  {
    q: "What if I miss a day?",
    a: "Your progress and streak are saved. You pick up exactly where you left off — no penalty beyond your streak resetting.",
  },
];

export default async function LandingPage() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <span className="font-heading text-lg font-semibold tracking-tight">Bonjour</span>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link href="/sign-in" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
              Sign in
            </Link>
            <Link href="/sign-up" className={cn(buttonVariants({ size: "sm" }), "ml-1")}>
              Start Learning
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,color-mix(in_oklch,var(--color-primary)_14%,transparent),transparent)]"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center md:py-24">
          <h1 className="text-4xl font-semibold text-balance md:text-5xl">
            Learn French from Zero. <span className="text-primary">Speak with Confidence.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground text-balance">
            Follow a structured French learning path designed to take you from your first French
            sounds to real conversations.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/sign-up" className={cn(buttonVariants({ size: "lg" }), "px-6")}>
              Start Learning
            </Link>
            <Link
              href="#roadmap"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "px-6")}
            >
              Explore the Course
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center text-2xl font-semibold">How it works</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, i) => (
              <Card key={step.title}>
                <CardHeader>
                  <div
                    className={cn(
                      "flex size-9 items-center justify-center rounded-full",
                      ICON_CHIP_STYLES[i % ICON_CHIP_STYLES.length],
                    )}
                  >
                    <step.icon className="size-4.5" aria-hidden="true" />
                  </div>
                  <CardTitle className="mt-2 text-base">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{step.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-2xl font-semibold">One learning path, start to finish</h2>
          <p className="mt-2 text-center text-muted-foreground">
            You always know where you are and what comes next.
          </p>
          <ol className="mt-10 space-y-3">
            {ROADMAP.map((item, i) => (
              <li key={item.level} className="flex gap-4 rounded-lg border border-border p-4">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium",
                    ICON_CHIP_STYLES[i % ICON_CHIP_STYLES.length],
                  )}
                >
                  {i}
                </span>
                <div>
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {item.level}
                  </p>
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AI tutor + speaking + progress */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto grid max-w-5xl gap-4 px-4 sm:grid-cols-3">
          <Card>
            <CardHeader>
              <div className={cn("flex size-9 items-center justify-center rounded-full", ICON_CHIP_STYLES[0])}>
                <MessageCircle className="size-4.5" aria-hidden="true" />
              </div>
              <CardTitle className="mt-2 text-base">A scoped AI tutor</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Ask for an explanation, get a correction, or generate extra practice — always
                grounded in the lesson you&apos;re on, never random content.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className={cn("flex size-9 items-center justify-center rounded-full", ICON_CHIP_STYLES[1])}>
                <Mic className="size-4.5" aria-hidden="true" />
              </div>
              <CardTitle className="mt-2 text-base">Speaking practice</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Practice real scenarios with an AI conversation partner that matches your current
                level.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className={cn("flex size-9 items-center justify-center rounded-full", ICON_CHIP_STYLES[2])}>
                <ListChecks className="size-4.5" aria-hidden="true" />
              </div>
              <CardTitle className="mt-2 text-base">Clear progress</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                XP, streaks, and a single obvious &quot;Continue Learning&quot; button — never a
                dashboard you have to decode.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials placeholder */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">From learners</h2>
          <div className="mt-8 rounded-lg border border-dashed border-border p-10">
            <MessagesSquare className="mx-auto size-6 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 text-sm text-muted-foreground">
              We&apos;re just getting started — learner stories will appear here as people
              complete the course.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing placeholder */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Pricing</h2>
          <p className="mt-3 text-muted-foreground">
            Free to start, with the full beginner curriculum included. Premium plans with higher
            AI tutor limits are coming soon.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-center text-2xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-6">
            {FAQS.map((faq) => (
              <div key={faq.q}>
                <p className="font-medium">{faq.q}</p>
                <p className="mt-1 text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 text-sm text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Bonjour</span>
          <span>Made for French learners starting from zero.</span>
        </div>
      </footer>
    </div>
  );
}
