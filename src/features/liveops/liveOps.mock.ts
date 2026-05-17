import type { DailyQuestDefinition, LiveEvent } from "@/types/liveOps";

export const dailyQuestDefinitions: DailyQuestDefinition[] = [
  {
    id: "daily-xp-surge",
    title: "Charge the rail",
    subtitle: "Earn XP from any room",
    metric: "dailyXp",
    target: 90,
    rewardXp: 25
  },
  {
    id: "clean-room",
    title: "Clean room",
    subtitle: "Complete one room perfectly",
    metric: "perfectRooms",
    target: 1,
    rewardXp: 40
  },
  {
    id: "mistake-sweep",
    title: "Mistake sweep",
    subtitle: "Clear saved misses in Training",
    metric: "mistakeClears",
    target: 3,
    rewardXp: 30
  }
];

export const activeLiveEvent: LiveEvent = {
  id: "syntax-surge-weekend",
  title: "Syntax Surge",
  subtitle: "Double quest rewards on fast, accurate runs",
  endsIn: "2D 14H",
  bonusLabel: "2X QUEST XP",
  accent: "purple",
  targetXp: 420
};
