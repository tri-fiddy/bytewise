export type LessonXpInput = {
  baseXp: number;
  firstAttemptCorrectCount: number;
  totalQuestions: number;
};

export type LessonXpResult = {
  accuracy: number;
  baseXp: number;
  earnedXp: number;
  multiplier: number;
  perfectBonus: number;
};

export function calculateLessonXp({ baseXp, firstAttemptCorrectCount, totalQuestions }: LessonXpInput): LessonXpResult {
  const accuracy = totalQuestions === 0 ? 0 : Math.round((firstAttemptCorrectCount / totalQuestions) * 100);
  const multiplier = accuracy >= 100 ? 1.2 : accuracy >= 85 ? 1.1 : accuracy >= 70 ? 1 : 0.82;
  const perfectBonus = accuracy >= 100 ? Math.max(5, Math.round(baseXp * 0.12)) : 0;
  const earnedXp = Math.max(0, Math.round(baseXp * multiplier) + perfectBonus);

  return {
    accuracy,
    baseXp,
    earnedXp,
    multiplier,
    perfectBonus
  };
}
