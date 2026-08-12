"use client";

import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

export function ProgressSummary() {
  const progress = useQuery(api.progress.getOverallProgress);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">Course progress</CardTitle>
      </CardHeader>
      <CardContent>
        {progress === undefined ? (
          <Skeleton className="h-8 w-full" />
        ) : (
          <>
            <div className="flex items-baseline justify-between">
              <p className="text-2xl font-semibold text-primary">{progress.percent}%</p>
              <p className="text-sm text-muted-foreground">
                {progress.completedLessons} / {progress.totalLessons} lessons
              </p>
            </div>
            <Progress value={progress.percent} className="mt-2" />
          </>
        )}
      </CardContent>
    </Card>
  );
}
