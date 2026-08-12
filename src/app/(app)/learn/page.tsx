"use client";

import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LevelSection } from "@/components/curriculum/LevelSection";
import { Skeleton } from "@/components/ui/skeleton";

export default function LearnPage() {
  const levels = useQuery(api.levels.listLevels);

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:py-10">
      <Breadcrumbs items={[{ label: "Learn" }]} />
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">Your learning path</h1>
      <p className="mt-1 text-muted-foreground">Follow the path in order — every lesson builds on the last.</p>

      <div className="mt-6 space-y-3">
        {levels === undefined && (
          <>
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </>
        )}
        {levels?.map((level) => (
          <LevelSection
            key={level._id}
            slug={level.slug}
            order={level.order}
            title={level.title}
            description={level.description}
          />
        ))}
      </div>
    </div>
  );
}
