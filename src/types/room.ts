export type RoomStatus = "complete" | "active" | "available" | "locked";

export type Room = {
  id: string;
  floorId: string;
  roomNumber: number;
  title: string;
  subtitle: string;
  objective: string;
  objectives: string[];
  topicTags: string[];
  status: RoomStatus;
  progress: number;
  estimatedDuration: string;
  challengeCount: number;
  difficulty: "Primer" | "Core" | "Stretch" | "Boss";
  accent: "blue" | "purple" | "emerald" | "gold";
};
