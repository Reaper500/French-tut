import { Button } from "@/components/ui/button";
import { PartyPopper } from "lucide-react";

export function CompleteStage({
  xpEarned,
  onFinish,
}: {
  xpEarned: number;
  onFinish: () => void;
}) {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-warm/20">
        <PartyPopper className="size-6 text-warm" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-xl font-semibold">Lesson complete!</h2>
      <p className="mt-1 text-muted-foreground">You earned {xpEarned} XP.</p>

      <Button size="lg" className="mt-6" onClick={onFinish}>
        Continue Learning
      </Button>
    </div>
  );
}
