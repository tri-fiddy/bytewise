export type DailyQuestMetric = "dailyXp" | "roomsCompleted" | "perfectRooms" | "mistakeClears";

export type DailyQuestDefinition = {
  id: string;
  title: string;
  subtitle: string;
  metric: DailyQuestMetric;
  target: number;
  rewardXp: number;
};

export type DailyQuestProgress = DailyQuestDefinition & {
  current: number;
  progress: number;
  completed: boolean;
};

export type LiveEvent = {
  id: string;
  title: string;
  subtitle: string;
  endsIn: string;
  bonusLabel: string;
  accent: "electric" | "purple" | "emerald" | "gold";
  targetXp: number;
};

export type LiveEventProgress = LiveEvent & {
  currentXp: number;
  progress: number;
};
