"use client";

import { useEffect } from "react";
import { useMutation } from "convex/react";
import { usePathname, useRouter } from "next/navigation";
import { api } from "@convex/_generated/api";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { TopNav } from "@/components/layout/TopNav";
import { BottomNav } from "@/components/layout/BottomNav";
import { cn } from "@/lib/utils";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const ensureUser = useMutation(api.users.ensureUser);
  const { user } = useCurrentUser();
  const pathname = usePathname();
  const router = useRouter();
  const isOnboarding = pathname === "/onboarding";

  useEffect(() => {
    ensureUser().catch(() => {
      // Clerk auth token may not have propagated to Convex yet; the query
      // subscription will retry once it does.
    });
  }, [ensureUser]);

  useEffect(() => {
    if (user && !user.onboardingCompleted && !isOnboarding) {
      router.replace("/onboarding");
    }
  }, [user, isOnboarding, router]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div
          className="size-6 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-primary"
          role="status"
          aria-label="Loading"
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      {!isOnboarding && <TopNav />}
      <main className={cn("flex-1", !isOnboarding && "pb-16 md:pb-0")}>{children}</main>
      {!isOnboarding && <BottomNav />}
    </div>
  );
}
