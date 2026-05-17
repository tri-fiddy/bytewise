import { create } from "zustand";

import { completeLessonForStreak } from "@/features/progress/streakCompletionService";
import { GUEST_USER_ID, localStreakRepository } from "@/features/progress/streakRepository";
import type { LessonResult } from "@/features/progress/lessonAttemptService";

export type RoomResult = {
  bestAccuracy: number;
  completions: number;
  correctCount: number;
  firstAttemptCorrectCount: number;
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
  missedQuestionIds: string[];
  completedAt: string;
};

export type StreakHydrationStatus = "idle" | "loading" | "ready" | "error";

export type ProgressState = {
  streak: number;
  lastLearningDate?: string;
  currentFloorId: string;
  completedRoomIds: string[];
  lessonAttemptHistory: LessonAttemptHistoryItem[];
  roomResults: Record<string, RoomResult>;
  lastStreakCompletedAt?: string;
  lastStreakDidAdvance?: boolean;
  streakHydrationStatus: StreakHydrationStatus;
  streakHydrationError?: string;
  completeRoom: (payload: LessonResult) => Promise<void>;
  hydrateStreak: (userId?: string) => Promise<void>;
  setCurrentFloor: (floorId: string) => void;
};

const guestBootstrapStreak = {
  streak: 0,
  lastLearningDate: undefined
};

const initialCompletedRoomIds = [
  "orientation-lobby",
  "orientation-controls",
  "orientation-ascender",
  "syntax-signals"
];

const initialRoomResults = initialCompletedRoomIds.reduce<Record<string, RoomResult>>((results, roomId) => {
  results[roomId] = {
    bestAccuracy: 100,
    completions: 1,
    correctCount: 4,
    firstAttemptCorrectCount: 4,
    missedQuestionIds: [],
    totalQuestions: 4,
    lastCompletedAt: new Date().toISOString()
  };

  return results;
}, {});

function toErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unable to hydrate streak state.";
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  ...guestBootstrapStreak,
  currentFloorId: "syntax",
  completedRoomIds: initialCompletedRoomIds,
  lessonAttemptHistory: [],
  roomResults: initialRoomResults,
  streakHydrationStatus: "idle",
  completeRoom: async (payload) => {
    const state = get();
    const previousResult = state.roomResults[payload.roomId];
    const completedRoomIds = state.completedRoomIds.includes(payload.roomId)
      ? state.completedRoomIds
      : [...state.completedRoomIds, payload.roomId];
    const roomResults = {
      ...state.roomResults,
      [payload.roomId]: {
        bestAccuracy: Math.max(previousResult?.bestAccuracy ?? 0, payload.accuracy),
        completions: (previousResult?.completions ?? 0) + 1,
        correctCount: payload.correctCount,
        firstAttemptCorrectCount: payload.firstAttemptCorrectCount,
        missedQuestionIds: payload.missedQuestionIds,
        totalQuestions: payload.totalQuestions,
        lastCompletedAt: payload.completedAt
      }
    };

    set({
      completedRoomIds,
      lessonAttemptHistory: [
        {
          attemptId: payload.attemptId,
          roomId: payload.roomId,
          floorId: payload.floorId,
          roomTitle: payload.roomTitle,
          accuracy: payload.accuracy,
          missedQuestionIds: payload.missedQuestionIds,
          completedAt: payload.completedAt
        },
        ...state.lessonAttemptHistory
      ].slice(0, 30),
      roomResults,
      currentFloorId: payload.floorId,
      lastStreakCompletedAt: payload.completedAt,
      lastStreakDidAdvance: undefined,
      streakHydrationError: undefined
    });

    try {
      const streakResult = await completeLessonForStreak({
        userId: GUEST_USER_ID,
        completedAt: new Date(payload.completedAt)
      });

      set({
        streak: streakResult.record.streak,
        lastLearningDate: streakResult.record.lastLearningDate,
        lastStreakDidAdvance: streakResult.didAdvance,
        streakHydrationStatus: "ready"
      });
    } catch (error) {
      set({
        streakHydrationStatus: "error",
        streakHydrationError: toErrorMessage(error),
        lastStreakDidAdvance: false
      });
    }
  },
  hydrateStreak: async (userId = GUEST_USER_ID) => {
    set({ streakHydrationStatus: "loading", streakHydrationError: undefined });

    try {
      const record = await localStreakRepository.getStreak(userId);
      const nextRecord = record ?? guestBootstrapStreak;

      if (!record) {
        await localStreakRepository.saveStreak(userId, nextRecord);
      }

      set({
        streak: nextRecord.streak,
        lastLearningDate: nextRecord.lastLearningDate,
        streakHydrationStatus: "ready"
      });
    } catch (error) {
      set({
        streakHydrationStatus: "error",
        streakHydrationError: toErrorMessage(error)
      });
    }
  },
  setCurrentFloor: (floorId) => set({ currentFloorId: floorId })
}));
