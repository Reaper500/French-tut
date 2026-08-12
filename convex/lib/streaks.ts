/** dateKey is a "YYYY-MM-DD" string, always compared in UTC to avoid timezone drift. */
function daysBetween(a: string, b: string): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / msPerDay);
}

export interface StreakState {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate?: string;
}

/** Pure transition: given the user's prior streak state and today's date, returns the next state. */
export function nextStreakState(prev: StreakState, today: string): Required<StreakState> {
  if (prev.lastActiveDate === today) {
    return {
      currentStreak: prev.currentStreak,
      longestStreak: prev.longestStreak,
      lastActiveDate: today,
    };
  }

  const continuedStreak = prev.lastActiveDate !== undefined && daysBetween(prev.lastActiveDate, today) === 1;
  const currentStreak = continuedStreak ? prev.currentStreak + 1 : 1;

  return {
    currentStreak,
    longestStreak: Math.max(prev.longestStreak, currentStreak),
    lastActiveDate: today,
  };
}
