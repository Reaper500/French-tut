"use client";

import { use } from "react";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LessonListItem } from "@/components/curriculum/LessonListItem";
import { Skeleton } from "@/components/ui/skeleton";

export default function ModulePage({
  params,
}: {
  params: Promise<{ levelSlug: string; moduleSlug: string }>;
}) {
  const { levelSlug, moduleSlug } = use(params);
  const level = useQuery(api.levels.getLevelBySlug, { slug: levelSlug });
  const courseModule = useQuery(api.modules.getModuleBySlug, { slug: moduleSlug });
  const lessons = useQuery(
    api.lessons.listLessonsByModule,
    courseModule ? { moduleId: courseModule._id } : "skip",
  );
  const curriculumProgress = useQuery(api.progress.getCurriculumProgress);
  const statusByLessonId = new Map(curriculumProgress?.map((p) => [p.lessonId, p.status]));

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:py-10">
      <Breadcrumbs
        items={[
          { label: "Learn", href: "/learn" },
          { label: level?.title ?? "...", href: `/learn/${levelSlug}` },
          { label: courseModule?.title ?? "..." },
        ]}
      />
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{courseModule?.title}</h1>
      <p className="mt-1 text-muted-foreground">{courseModule?.description}</p>

      <div className="mt-6 space-y-2.5">
        {lessons === undefined && (
          <>
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </>
        )}
        {lessons?.map((lesson) => (
          <LessonListItem
            key={lesson._id}
            slug={lesson.slug}
            order={lesson.order}
            title={lesson.title}
            estimatedMinutes={lesson.estimatedMinutes}
            status={statusByLessonId.get(lesson._id) ?? "locked"}
          />
        ))}
      </div>
    </div>
  );
}
