import { create } from "zustand";

type ProgressState = {
  xp: number;
  streak: number;
  currentFloorId: string;
  awardRoomCompletion: (xpReward: number) => void;
  setCurrentFloor: (floorId: string) => void;
};

export const useProgressStore = create<ProgressState>((set) => ({
  xp: 2480,
  streak: 12,
  currentFloorId: "syntax",
  awardRoomCompletion: (xpReward) => set((state) => ({ xp: state.xp + xpReward, streak: state.streak + 1 })),
  setCurrentFloor: (floorId) => set({ currentFloorId: floorId })
}));
