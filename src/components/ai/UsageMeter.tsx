"use client";

import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import type { AiFunctionType } from "@/lib/ai/limits";

export function UsageMeter({ functionType }: { functionType: AiFunctionType }) {
  const usage = useQuery(api.ai.usage.getTodayUsage);
  if (!usage) return null;

  const remaining = usage.remaining[functionType];
  const limit = usage.limits[functionType];

  return (
    <p className="text-xs text-muted-foreground">
      {remaining > 0 ? `${remaining} of ${limit} left today` : "Daily limit reached — try again tomorrow"}
    </p>
  );
}
