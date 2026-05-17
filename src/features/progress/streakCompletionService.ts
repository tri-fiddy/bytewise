import { updateDailyStreak } from "@/features/progress/streakService";
import { localStreakRepository, StreakRecord, StreakRepository } from "@/features/progress/streakRepository";

export type CompleteLessonForStreakInput = {
  userId: string;
  completedAt?: Date;
  repository?: StreakRepository;
};

export type CompleteLessonForStreakResult = {
  didAdvance: boolean;
  record: StreakRecord;
};

export async function completeLessonForStreak({
  userId,
  completedAt = new Date(),
  repository = localStreakRepository
}: CompleteLessonForStreakInput): Promise<CompleteLessonForStreakResult> {
  const currentRecord = await repository.getStreak(userId);
  const streakResult = updateDailyStreak({
    currentStreak: currentRecord?.streak ?? 0,
    lastLearningDate: currentRecord?.lastLearningDate,
    activityDate: completedAt
  });
  const record = {
    streak: streakResult.streak,
    lastLearningDate: streakResult.learningDate
  };

  await repository.saveStreak(userId, record);

  return {
    didAdvance: streakResult.didAdvance,
    record
  };
}
