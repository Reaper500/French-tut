import Link from "next/link";
import { ChevronRight, Clock, Lock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type LessonStatus = "completed" | "current" | "locked";

export function LessonListItem({
  slug,
  order,
  title,
  estimatedMinutes,
  status,
}: {
  slug: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  status: LessonStatus;
}) {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";

  const inner = (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg border p-3.5 transition-colors",
        isLocked ? "border-border opacity-50" : "border-border hover:border-muted-foreground/40",
        status === "current" && "border-primary",
      )}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-medium",
          isCompleted ? "bg-success/15 text-success" : "bg-accent text-accent-foreground",
        )}
      >
        {isCompleted ? <CheckCircle2 className="size-4" aria-hidden="true" /> : order + 1}
      </span>
      <div className="flex-1">
        <p className="font-medium">{title}</p>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3" aria-hidden="true" />
          {estimatedMinutes} min
        </p>
      </div>
      {isLocked ? (
        <Lock className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      ) : (
        <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      )}
    </div>
  );

  if (isLocked) {
    return (
      <div aria-disabled="true" aria-label={`${title} (locked)`}>
        {inner}
      </div>
    );
  }

  return (
    <Link href={`/lesson/${slug}`} aria-label={title}>
      {inner}
    </Link>
  );
}
