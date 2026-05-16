import { create } from "zustand";

type ProgressState = {
  xp: number;
  streak: number;
  currentFloorId: string;
  setCurrentFloor: (floorId: string) => void;
};

export const useProgressStore = create<ProgressState>((set) => ({
  xp: 2480,
  streak: 12,
  currentFloorId: "syntax",
  setCurrentFloor: (floorId) => set({ currentFloorId: floorId })
}));
