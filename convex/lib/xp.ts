export function calculateLessonXp(results: { isCorrect: boolean; xpValue: number }[]): number {
  return results.filter((r) => r.isCorrect).reduce((sum, r) => sum + r.xpValue, 0);
}
