"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContinueLearningCard } from "@/components/dashboard/ContinueLearningCard";
import { ProgressSummary } from "@/components/dashboard/ProgressSummary";
import { StreakDisplay } from "@/components/dashboard/StreakDisplay";
import { WeakAreasList } from "@/components/dashboard/WeakAreasList";
import Link from "next/link";

const GOAL_LABELS: Record<string, string> = {
  school_exams: "School / exams",
  travel: "Travel",
  work: "Work",
  business: "Business",
  relocation: "Relocation",
  personal_interest: "Personal interest",
  conversation: "Conversation",
};

const LEVEL_LABELS: Record<string, string> = {
  complete_beginner: "Complete beginner",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export default function DashboardPage() {
  const { user } = useCurrentUser();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:py-10">
      <Breadcrumbs items={[{ label: "Dashboard" }]} />

      <h1 className="mt-2 text-2xl font-semibold tracking-tight">
        Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}
      </h1>
      <p className="mt-1 text-muted-foreground">
        Here&apos;s where you left off with your French learning journey.
      </p>

      <div className="mt-6 space-y-4">
        <ContinueLearningCard />
        <ProgressSummary />
        <StreakDisplay currentStreak={user?.currentStreak ?? 0} xpTotal={user?.xpTotal ?? 0} />
        <WeakAreasList />

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Your goal</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <p>
              <span className="text-muted-foreground">Level: </span>
              {user?.level ? LEVEL_LABELS[user.level] : "—"}
            </p>
            <p>
              <span className="text-muted-foreground">Goal: </span>
              {user?.goal ? GOAL_LABELS[user.goal] : "—"}
            </p>
            <p>
              <span className="text-muted-foreground">Daily goal: </span>
              {user?.dailyGoalMinutes ? `${user.dailyGoalMinutes} min/day` : "—"}
            </p>
          </CardContent>
        </Card>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Want to update your level or goal?{" "}
        <Link href="/profile" className="font-medium text-foreground underline underline-offset-4">
          Edit your profile
        </Link>
        .
      </p>
    </div>
  );
}
