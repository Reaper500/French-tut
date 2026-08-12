import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame } from "lucide-react";

export function StreakDisplay({ currentStreak, xpTotal }: { currentStreak: number; xpTotal: number }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">XP total</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold text-primary">{xpTotal}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Streak</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="flex items-center gap-1.5 text-2xl font-semibold">
            {currentStreak > 0 && <Flame className="size-5 fill-warm text-warm" aria-hidden="true" />}
            {currentStreak} {currentStreak === 1 ? "day" : "days"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
