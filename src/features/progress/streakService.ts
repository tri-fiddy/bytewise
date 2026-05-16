const DAY_IN_MS = 24 * 60 * 60 * 1000;

export type StreakUpdateInput = {
  currentStreak: number;
  lastLearningDate?: string;
  activityDate?: Date;
};

export type StreakUpdateResult = {
  streak: number;
  learningDate: string;
  didAdvance: boolean;
};

export function getLocalDateKey(date = new Date()) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60 * 1000);
  return localDate.toISOString().slice(0, 10);
}

function getDayDistance(fromDateKey: string, toDateKey: string) {
  const from = new Date(`${fromDateKey}T00:00:00`);
  const to = new Date(`${toDateKey}T00:00:00`);
  return Math.round((to.getTime() - from.getTime()) / DAY_IN_MS);
}

export function updateDailyStreak({ currentStreak, lastLearningDate, activityDate = new Date() }: StreakUpdateInput): StreakUpdateResult {
  const learningDate = getLocalDateKey(activityDate);

  if (!lastLearningDate) {
    return {
      streak: Math.max(1, currentStreak),
      learningDate,
      didAdvance: true
    };
  }

  const dayDistance = getDayDistance(lastLearningDate, learningDate);

  if (dayDistance <= 0) {
    return {
      streak: currentStreak,
      learningDate: lastLearningDate,
      didAdvance: false
    };
  }

  if (dayDistance === 1) {
    return {
      streak: currentStreak + 1,
      learningDate,
      didAdvance: true
    };
  }

  return {
    streak: 1,
    learningDate,
    didAdvance: true
  };
}
