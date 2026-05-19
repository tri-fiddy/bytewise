import { FloorBriefing } from "@/types/briefing";
import { Question } from "@/types/question";

export type SystemDesignRoomDifficulty = "Primer" | "Core" | "Stretch" | "Boss";

export type SystemDesignRoomContent = {
  floorId: string;
  roomId: string;
  title: string;
  estimatedDuration: string;
  difficulty: SystemDesignRoomDifficulty;
  topicTags: string[];
  reading: FloorBriefing;
  questions: Question[];
};
