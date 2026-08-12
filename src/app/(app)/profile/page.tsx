"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Doc } from "@convex/_generated/dataModel";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LEVEL_OPTIONS = [
  { value: "complete_beginner", label: "Complete beginner" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const GOAL_OPTIONS = [
  { value: "school_exams", label: "School / exams" },
  { value: "travel", label: "Travel" },
  { value: "work", label: "Work" },
  { value: "business", label: "Business" },
  { value: "relocation", label: "Relocation" },
  { value: "personal_interest", label: "Personal interest" },
  { value: "conversation", label: "Conversation" },
];

const TIME_OPTIONS = [5, 10, 20, 30];

export default function ProfilePage() {
  const { user } = useCurrentUser();

  return (
    <div className="mx-auto max-w-xl px-4 py-6 md:py-10">
      <Breadcrumbs items={[{ label: "Profile" }]} />
      <h1 className="mt-2 mb-6 text-2xl font-semibold tracking-tight">Your profile</h1>
      {user && <ProfileForm key={user._id} user={user} />}
    </div>
  );
}

function ProfileForm({ user }: { user: Doc<"users"> }) {
  const updateProfile = useMutation(api.users.updateProfile);

  const [name, setName] = useState(user.name ?? "");
  const [level, setLevel] = useState(user.level ?? "");
  const [goal, setGoal] = useState(user.goal ?? "");
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(user.dailyGoalMinutes ?? 10);
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");

  async function handleSave() {
    setStatus("saving");
    await updateProfile({ name, level, goal, dailyGoalMinutes });
    setStatus("saved");
    setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={user.email} disabled />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Learning preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <Label className="mb-2 block">French level</Label>
            <div className="grid grid-cols-2 gap-2">
              {LEVEL_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => setLevel(o.value)}
                  className={cn(
                    "rounded-md border px-3 py-2 text-left text-sm transition-colors",
                    level === o.value ? "border-primary bg-accent" : "border-border hover:border-muted-foreground/40",
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-2 block">Learning goal</Label>
            <div className="grid grid-cols-2 gap-2">
              {GOAL_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => setGoal(o.value)}
                  className={cn(
                    "rounded-md border px-3 py-2 text-left text-sm transition-colors",
                    goal === o.value ? "border-primary bg-accent" : "border-border hover:border-muted-foreground/40",
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-2 block">Daily goal</Label>
            <div className="grid grid-cols-4 gap-2">
              {TIME_OPTIONS.map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  onClick={() => setDailyGoalMinutes(minutes)}
                  className={cn(
                    "rounded-md border px-3 py-2 text-sm transition-colors",
                    dailyGoalMinutes === minutes
                      ? "border-primary bg-accent"
                      : "border-border hover:border-muted-foreground/40",
                  )}
                >
                  {minutes} min
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 flex items-center gap-3">
        <Button onClick={handleSave} disabled={status === "saving"}>
          {status === "saving" ? "Saving..." : status === "saved" ? "Saved" : "Save changes"}
        </Button>
      </div>
    </>
  );
}
