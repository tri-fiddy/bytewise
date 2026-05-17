import { useShallow } from "zustand/react/shallow";

import { useProgressStore } from "@/state/progressStore";

export function useProgressSnapshot() {
  return useProgressStore(
    useShallow((state) => ({
      completedRoomIds: state.completedRoomIds,
      currentFloorId: state.currentFloorId
    }))
  );
}
