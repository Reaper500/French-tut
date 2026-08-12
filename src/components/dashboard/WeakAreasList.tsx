"use client";

import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown } from "lucide-react";

export function WeakAreasList() {
  const weakAreas = useQuery(api.progress.getWeakAreas);

  if (!weakAreas || weakAreas.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <TrendingDown className="size-4" aria-hidden="true" />
          Needs more practice
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {weakAreas.map((area) => (
          <div key={area.moduleTitle} className="flex items-center justify-between text-sm">
            <span>{area.moduleTitle}</span>
            <span className="text-muted-foreground">{area.accuracy}% accuracy</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
