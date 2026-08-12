"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { useRouter } from "next/navigation";
import { api } from "@convex/_generated/api";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Progress } from "@/components/ui/progress";
import { LearnStage } from "./stages/LearnStage";
import { SeeStage } from "./stages/SeeStage";
import { ListenStage } from "./stages/ListenStage";
import { PracticeStage, type ExerciseResult } from "./stages/PracticeStage";
import { ReviewStage } from "./stages/ReviewStage";
import { CompleteStage } from "./stages/CompleteStage";
import type { ExerciseDoc } from "@/components/exercises/ExerciseRenderer";
import { AiTutorPanel } from "@/components/ai/AiTutorPanel";

const STAGES = ["learn", "see", "listen", "practice", "test", "review", "complete"] as const;
type Stage = (typeof STAGES)[number];

export function LessonViewer({ lessonSlug }: { lessonSlug: string }) {
  const router = useRouter();
  const detail = useQuery(api.lessons.getLessonDetail, { slug: lessonSlug });
  const practiceExercises = useQuery(
    api.exercises.listExercisesByLessonStage,
    detail ? { lessonId: detail.lesson._id, stage: "practice" } : "skip",
  );
  const testExercises = useQuery(
    api.exercises.listExercisesByLessonStage,
    detail ? { lessonId: detail.lesson._id, stage: "test" } : "skip",
  );

  const startLesson = useMutation(api.lessonProgress.startLesson);
  const advanceStage = useMutation(api.lessonProgress.advanceStage);
  const completeLesson = useMutation(api.lessonProgress.completeLesson);

  const [stageIndex, setStageIndex] = useState(0);
  const [testResults, setTestResults] = useState<ExerciseResult[]>([]);
  const [completion, setCompletion] = useState<{ xpEarned: number } | null>(null);

  const lessonId = detail?.lesson._id;

  useEffect(() => {
    if (lessonId) startLesson({ lessonId });
    // Only re-fire if the learner navigates to a different lesson.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const stage: Stage = STAGES[stageIndex];

  useEffect(() => {
    if (lessonId) advanceStage({ lessonId, stage });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, stage]);

  useEffect(() => {
    if (stage === "complete" && lessonId && !completion) {
      completeLesson({ lessonId }).then((result) => setCompletion(result));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, lessonId]);

  if (!detail || !practiceExercises || !testExercises) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="h-4 w-40 animate-pulse rounded bg-muted" />
        <div className="mt-6 h-64 animate-pulse rounded-lg bg-muted" />
      </div>
    );
  }

  const stageProgressIndex = STAGES.indexOf(stage);

  function goNext() {
    setStageIndex((i) => Math.min(i + 1, STAGES.length - 1));
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:py-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Breadcrumbs
          items={[
            { label: detail.level.title, href: `/learn/${detail.level.slug}` },
            { label: detail.module.title, href: `/learn/${detail.level.slug}/${detail.module.slug}` },
            { label: detail.lesson.title },
          ]}
        />
        {stage !== "complete" && (
          <div className="self-start">
            <AiTutorPanel lessonId={detail.lesson._id} />
          </div>
        )}
      </div>

      {stage !== "complete" && (
        <Progress value={((stageProgressIndex + 1) / (STAGES.length - 1)) * 100} className="mt-4 mb-6" />
      )}

      {stage === "learn" && (
        <LearnStage content={detail.lesson.content.learn} lessonId={detail.lesson._id} onNext={goNext} />
      )}
      {stage === "see" && <SeeStage content={detail.lesson.content.see} onNext={goNext} />}
      {stage === "listen" && <ListenStage content={detail.lesson.content.listen} onNext={goNext} />}
      {stage === "practice" && (
        <PracticeStage
          title="Practice"
          exercises={practiceExercises as ExerciseDoc[]}
          lessonId={detail.lesson._id}
          onDone={goNext}
        />
      )}
      {stage === "test" && (
        <PracticeStage
          title="Test"
          exercises={testExercises as ExerciseDoc[]}
          lessonId={detail.lesson._id}
          onDone={(results) => {
            setTestResults(results);
            goNext();
          }}
        />
      )}
      {stage === "review" && (
        <ReviewStage exercises={testExercises as ExerciseDoc[]} results={testResults} onNext={goNext} />
      )}
      {stage === "complete" && (
        <CompleteStage xpEarned={completion?.xpEarned ?? 0} onFinish={() => router.push("/learn")} />
      )}
    </div>
  );
}
