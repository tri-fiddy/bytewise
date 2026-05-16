export type FloorStatus = "complete" | "active" | "available" | "locked";

export type Floor = {
  id: string;
  floorNumber: number;
  title: string;
  subtitle: string;
  summary: string;
  objectives: string[];
  progress: number;
  locked: boolean;
  xpReward: number;
  estimatedDuration: string;
  lessonCount: number;
  accent: "blue" | "purple" | "emerald" | "gold";
  status: FloorStatus;
};
