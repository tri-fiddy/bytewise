import { create } from "zustand";

import { floors } from "@/features/home/floors.mock";
import { getRoomsForFloor } from "@/features/rooms/rooms.mock";

export type AchievementId = "first-room" | "perfect-room" | "streak-7" | "daily-goal" | "floor-clear";

export type RoomCompletionPayload = {
  floorId: string;
  roomId: string;
  xpEarned: number;
  accuracy: number;
  correctCount: number;
  totalQuestions: number;
};

export type RoomResult = {
  bestAccuracy: number;
  bestXp: number;
  completions: number;
  correctCount: number;
  totalQuestions: number;
  lastCompletedAt: string;
};

export type ProgressState = {
  xp: number;
  streak: number;
  dailyXp: number;
  dailyGoalXp: number;
  currentFloorId: string;
  completedRoomIds: string[];
  roomResults: Record<string, RoomResult>;
  unlockedAchievementIds: AchievementId[];
  completeRoom: (payload: RoomCompletionPayload) => void;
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
    totalQuestions: 4,
    lastCompletedAt: new Date().toISOString()
  };

  return results;
}, {});

function getUnlockedAchievements(state: ProgressState, payload: RoomCompletionPayload, completedRoomIds: string[]) {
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

  if (state.streak + 1 >= 7) {
    unlocked.add("streak-7");
  }

  if (state.dailyXp + payload.xpEarned >= state.dailyGoalXp) {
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
  currentFloorId: "syntax",
  completedRoomIds: initialCompletedRoomIds,
  roomResults: initialRoomResults,
  unlockedAchievementIds: ["first-room", "streak-7", "floor-clear"],
  completeRoom: (payload) => set((state) => {
    const now = new Date().toISOString();
    const previousResult = state.roomResults[payload.roomId];
    const completedRoomIds = state.completedRoomIds.includes(payload.roomId)
      ? state.completedRoomIds
      : [...state.completedRoomIds, payload.roomId];
    const roomResults = {
      ...state.roomResults,
      [payload.roomId]: {
        bestAccuracy: Math.max(previousResult?.bestAccuracy ?? 0, payload.accuracy),
        bestXp: Math.max(previousResult?.bestXp ?? 0, payload.xpEarned),
        completions: (previousResult?.completions ?? 0) + 1,
        correctCount: payload.correctCount,
        totalQuestions: payload.totalQuestions,
        lastCompletedAt: now
      }
    };

    return {
      xp: state.xp + payload.xpEarned,
      streak: state.streak + 1,
      dailyXp: Math.min(state.dailyGoalXp, state.dailyXp + payload.xpEarned),
      completedRoomIds,
      roomResults,
      unlockedAchievementIds: getUnlockedAchievements(state, payload, completedRoomIds),
      currentFloorId: payload.floorId
    };
  }),
  setCurrentFloor: (floorId) => set({ currentFloorId: floorId })
}));
