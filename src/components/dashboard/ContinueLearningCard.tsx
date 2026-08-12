"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PartyPopper } from "lucide-react";

export function ContinueLearningCard() {
  const nextLesson = useQuery(api.progress.getContinueLesson);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Learning</CardTitle>
      </CardHeader>
      <CardContent>
        {nextLesson === undefined && <Skeleton className="h-16 w-full" />}

        {nextLesson === null && (
          <div className="flex items-center gap-3">
            <PartyPopper className="size-5 text-primary" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">
              You&apos;ve completed every lesson available right now. More are on the way.
            </p>
          </div>
        )}

        {nextLesson && (
          <>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {nextLesson.levelTitle} &middot; {nextLesson.moduleTitle}
            </p>
            <p className="mt-0.5 text-lg font-medium">{nextLesson.lessonTitle}</p>
            <Link href={`/lesson/${nextLesson.lessonSlug}`} className={buttonVariants({ className: "mt-4" })}>
              {nextLesson.status === "in_progress" ? "Continue Learning" : "Start Lesson"}
            </Link>
          </>
        )}
      </CardContent>
    </Card>
  );
}
