import { create } from "zustand";

import { floors } from "@/features/home/floors.mock";
import type { LessonResult } from "@/features/progress/lessonAttemptService";
import { getLocalDateKey, updateDailyStreak } from "@/features/progress/streakService";
import { getRoomsForFloor } from "@/features/rooms/rooms.mock";

export type AchievementId = "first-room" | "perfect-room" | "streak-7" | "daily-goal" | "floor-clear";

export type RoomResult = {
  bestAccuracy: number;
  bestXp: number;
  completions: number;
  correctCount: number;
  firstAttemptCorrectCount: number;
  lastXpEarned: number;
  missedQuestionIds: string[];
  totalQuestions: number;
  lastCompletedAt: string;
};

export type LessonAttemptHistoryItem = {
  attemptId: string;
  roomId: string;
  floorId: string;
  roomTitle: string;
  accuracy: number;
  xpEarned: number;
  missedQuestionIds: string[];
  completedAt: string;
};

export type ProgressState = {
  xp: number;
  streak: number;
  dailyXp: number;
  dailyGoalXp: number;
  lastLearningDate?: string;
  currentFloorId: string;
  completedRoomIds: string[];
  lessonAttemptHistory: LessonAttemptHistoryItem[];
  roomResults: Record<string, RoomResult>;
  unlockedAchievementIds: AchievementId[];
  completeRoom: (payload: LessonResult) => void;
  setCurrentFloor: (floorId: string) => void;
};

const initialCompletedRoomIds = [
  "orientation-lobby",
  "orientation-controls",
  "orientation-ascender",
  "syntax-signals"
];

const initialRoomXp: Record<string, number> = {
  "orientation-lobby": 35,
  "orientation-controls": 40,
  "orientation-ascender": 45,
  "syntax-signals": 35
};

const initialRoomResults = initialCompletedRoomIds.reduce<Record<string, RoomResult>>((results, roomId) => {
  results[roomId] = {
    bestAccuracy: 100,
    bestXp: initialRoomXp[roomId],
    completions: 1,
    correctCount: 4,
    firstAttemptCorrectCount: 4,
    lastXpEarned: initialRoomXp[roomId],
    missedQuestionIds: [],
    totalQuestions: 4,
    lastCompletedAt: new Date().toISOString()
  };

  return results;
}, {});

function getUnlockedAchievements(state: ProgressState, payload: LessonResult, completedRoomIds: string[], nextStreak: number, nextDailyXp: number) {
  const unlocked = new Set<AchievementId>(state.unlockedAchievementIds);
  const floorRooms = getRoomsForFloor(payload.floorId);
  const floorCleared = floorRooms.every((room) => completedRoomIds.includes(room.id));
  const allRoomsCleared = floors.some((floor) => getRoomsForFloor(floor.id).every((room) => completedRoomIds.includes(room.id)));

  if (completedRoomIds.length > initialCompletedRoomIds.length) {
    unlocked.add("first-room");
  }

  if (payload.accuracy === 100) {
    unlocked.add("perfect-room");
  }

  if (nextStreak >= 7) {
    unlocked.add("streak-7");
  }

  if (nextDailyXp >= state.dailyGoalXp) {
    unlocked.add("daily-goal");
  }

  if (floorCleared || allRoomsCleared) {
    unlocked.add("floor-clear");
  }

  return Array.from(unlocked);
}

export const useProgressStore = create<ProgressState>((set) => ({
  xp: 2480,
  streak: 12,
  dailyXp: 40,
  dailyGoalXp: 90,
  lastLearningDate: getLocalDateKey(),
  currentFloorId: "syntax",
  completedRoomIds: initialCompletedRoomIds,
  lessonAttemptHistory: [],
  roomResults: initialRoomResults,
  unlockedAchievementIds: ["first-room", "streak-7", "floor-clear"],
  completeRoom: (payload) => set((state) => {
    const previousResult = state.roomResults[payload.roomId];
    const completedRoomIds = state.completedRoomIds.includes(payload.roomId)
      ? state.completedRoomIds
      : [...state.completedRoomIds, payload.roomId];
    const today = getLocalDateKey();
    const dailyXpBase = state.lastLearningDate === today ? state.dailyXp : 0;
    const nextDailyXp = Math.min(state.dailyGoalXp, dailyXpBase + payload.xpEarned);
    const streakResult = updateDailyStreak({
      currentStreak: state.streak,
      lastLearningDate: state.lastLearningDate
    });
    const roomResults = {
      ...state.roomResults,
      [payload.roomId]: {
        bestAccuracy: Math.max(previousResult?.bestAccuracy ?? 0, payload.accuracy),
        bestXp: Math.max(previousResult?.bestXp ?? 0, payload.xpEarned),
        completions: (previousResult?.completions ?? 0) + 1,
        correctCount: payload.correctCount,
        firstAttemptCorrectCount: payload.firstAttemptCorrectCount,
        lastXpEarned: payload.xpEarned,
        missedQuestionIds: payload.missedQuestionIds,
        totalQuestions: payload.totalQuestions,
        lastCompletedAt: payload.completedAt
      }
    };

    return {
      xp: state.xp + payload.xpEarned,
      streak: streakResult.streak,
      dailyXp: nextDailyXp,
      lastLearningDate: streakResult.learningDate,
      completedRoomIds,
      lessonAttemptHistory: [
        {
          attemptId: payload.attemptId,
          roomId: payload.roomId,
          floorId: payload.floorId,
          roomTitle: payload.roomTitle,
          accuracy: payload.accuracy,
          xpEarned: payload.xpEarned,
          missedQuestionIds: payload.missedQuestionIds,
          completedAt: payload.completedAt
        },
        ...state.lessonAttemptHistory
      ].slice(0, 30),
      roomResults,
      unlockedAchievementIds: getUnlockedAchievements(state, payload, completedRoomIds, streakResult.streak, nextDailyXp),
      currentFloorId: payload.floorId
    };
  }),
  setCurrentFloor: (floorId) => set({ currentFloorId: floorId })
}));
