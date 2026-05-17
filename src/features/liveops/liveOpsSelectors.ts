import { activeLiveEvent, dailyQuestDefinitions } from "@/features/liveops/liveOps.mock";
import type { ProgressState } from "@/state/progressStore";
import type { DailyQuestProgress, LiveEventProgress } from "@/types/liveOps";

type LiveOpsProgressInput = Pick<ProgressState, "dailyXp" | "roomResults" | "streak" | "xp"> & {
  missedQuestionCount: number;
};

function clampProgress(current: number, target: number) {
  if (target <= 0) {
    return 0;
  }

  return Math.min(1, current / target);
}

function getQuestValue(metric: DailyQuestProgress["metric"], progress: LiveOpsProgressInput) {
  const roomResults = Object.values(progress.roomResults);

  switch (metric) {
    case "dailyXp":
      return progress.dailyXp;
    case "roomsCompleted":
      return roomResults.length;
    case "perfectRooms":
      return roomResults.filter((room) => room.bestAccuracy >= 100).length;
    case "mistakeClears":
      return Math.max(0, 3 - progress.missedQuestionCount);
    default:
      return 0;
  }
}

export function getDailyQuestProgress(progress: LiveOpsProgressInput): DailyQuestProgress[] {
  return dailyQuestDefinitions.map((quest) => {
    const current = getQuestValue(quest.metric, progress);

    return {
      ...quest,
      current,
      progress: clampProgress(current, quest.target),
      completed: current >= quest.target
    };
  });
}

export function getLiveEventProgress(progress: LiveOpsProgressInput): LiveEventProgress {
  const questBonusXp = getDailyQuestProgress(progress)
    .filter((quest) => quest.completed)
    .reduce((sum, quest) => sum + quest.rewardXp, 0);
  const currentXp = Math.min(activeLiveEvent.targetXp, progress.dailyXp + questBonusXp + progress.streak * 8);

  return {
    ...activeLiveEvent,
    currentXp,
    progress: clampProgress(currentXp, activeLiveEvent.targetXp)
  };
}
