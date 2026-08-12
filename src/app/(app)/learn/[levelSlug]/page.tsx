"use client";

import { use } from "react";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ModuleCard } from "@/components/curriculum/ModuleCard";
import { Skeleton } from "@/components/ui/skeleton";

export default function LevelPage({
  params,
}: {
  params: Promise<{ levelSlug: string }>;
}) {
  const { levelSlug } = use(params);
  const level = useQuery(api.levels.getLevelBySlug, { slug: levelSlug });
  const modules = useQuery(
    api.modules.listModulesByLevel,
    level ? { levelId: level._id } : "skip",
  );

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:py-10">
      <Breadcrumbs items={[{ label: "Learn", href: "/learn" }, { label: level?.title ?? "..." }]} />
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{level?.title}</h1>
      <p className="mt-1 text-muted-foreground">{level?.description}</p>

      <div className="mt-6 space-y-3">
        {modules === undefined && (
          <>
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </>
        )}
        {modules?.map((module) => (
          <ModuleCard
            key={module._id}
            href={`/learn/${levelSlug}/${module.slug}`}
            order={module.order}
            title={module.title}
            description={module.description}
          />
        ))}
      </div>
    </div>
  );
}
