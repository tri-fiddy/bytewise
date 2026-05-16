import { floors } from "@/features/home/floors.mock";
import { getRoomsForFloor } from "@/features/rooms/rooms.mock";
import type { ProgressState } from "@/state/progressStore";
import type { Floor, FloorStatus } from "@/types/floor";
import type { Room, RoomStatus } from "@/types/room";

export type ProgressSnapshot = Pick<ProgressState, "completedRoomIds" | "currentFloorId" | "roomResults">;

function getCompletedSet(progress: ProgressSnapshot) {
  return new Set(progress.completedRoomIds);
}

function getFloorProgress(floorId: string, completedRooms: Set<string>) {
  const rooms = getRoomsForFloor(floorId);

  if (rooms.length === 0) {
    return 0;
  }

  const completedCount = rooms.filter((room) => completedRooms.has(room.id)).length;
  return completedCount / rooms.length;
}

function getFirstIncompleteFloorIndex(completedRooms: Set<string>) {
  const index = floors.findIndex((floor) => getFloorProgress(floor.id, completedRooms) < 1);
  return index === -1 ? floors.length - 1 : index;
}

export function getFloorsForProgress(progress: ProgressSnapshot): Floor[] {
  const completedRooms = getCompletedSet(progress);
  const firstIncompleteIndex = getFirstIncompleteFloorIndex(completedRooms);
  const highestPreviewIndex = Math.min(firstIncompleteIndex + 1, floors.length - 1);

  return floors.map((floor, index) => {
    const floorProgress = getFloorProgress(floor.id, completedRooms);
    const locked = index > highestPreviewIndex;
    let status: FloorStatus = "available";

    if (locked) {
      status = "locked";
    } else if (floorProgress >= 1) {
      status = "complete";
    } else if (floor.id === progress.currentFloorId || index === firstIncompleteIndex) {
      status = "active";
    }

    return {
      ...floor,
      progress: floorProgress,
      locked,
      status
    };
  });
}

export function getFloorForProgress(floorId: string, progress: ProgressSnapshot): Floor {
  return getFloorsForProgress(progress).find((floor) => floor.id === floorId) ?? getFloorsForProgress(progress)[0];
}

export function getRoomsForProgress(floorId: string, progress: ProgressSnapshot): Room[] {
  const completedRooms = getCompletedSet(progress);
  const floor = getFloorForProgress(floorId, progress);
  const rooms = getRoomsForFloor(floorId);
  const firstIncompleteIndex = rooms.findIndex((room) => !completedRooms.has(room.id));

  return rooms.map((room, index) => {
    const completed = completedRooms.has(room.id);
    const roomResult = progress.roomResults[room.id];
    const previousRoomComplete = index === 0 || completedRooms.has(rooms[index - 1].id);
    const locked = floor.locked || (!completed && !previousRoomComplete);
    let status: RoomStatus = "available";

    if (locked) {
      status = "locked";
    } else if (completed) {
      status = "complete";
    } else if (index === firstIncompleteIndex) {
      status = "active";
    }

    return {
      ...room,
      status,
      progress: completed ? 1 : status === "active" ? room.progress : 0,
      xpReward: roomResult?.bestXp ?? room.xpReward
    };
  });
}
