import { systemDesignFloorArticles } from "@/content/system-design-interview/floorArticles";
import {
  systemDesignAuthoredContentBundle,
  systemDesignAuthoredRoomContentByRoom,
  systemDesignQuestionsByRoom,
  systemDesignRoomReadingsByRoom,
  type SystemDesignAuthoredFloorContent,
  type SystemDesignAuthoredRoomContent
} from "@/content/system-design-interview/roomQuestions";
import type { FloorBriefing } from "@/types/briefing";
import type { Floor } from "@/types/floor";
import type { Question } from "@/types/question";
import type { Room } from "@/types/room";

type Accent = Floor["accent"];

const floorAccentCycle: Accent[] = ["blue", "purple", "emerald", "gold", "blue"];
const roomAccentCycle: Accent[] = ["emerald", "blue", "purple", "gold"];
const systemDesignCourse = systemDesignAuthoredContentBundle.courses[0];

function toMinuteLabel(minutes: number) {
  return `${minutes} min`;
}

function getDurationMinutes(duration: string) {
  const minutes = Number.parseInt(duration, 10);
  return Number.isFinite(minutes) ? minutes : 0;
}

function getAuthoredFloorDuration(floor: SystemDesignAuthoredFloorContent) {
  const totalMinutes = floor.rooms.reduce((total, room) => total + getDurationMinutes(room.estimatedDuration), 0);
  return toMinuteLabel(totalMinutes);
}

function toSystemDesignFloor(floor: SystemDesignAuthoredFloorContent, floorIndex: number): Floor {
  return {
    id: floor.id,
    floorNumber: floorIndex + 1,
    title: floor.title,
    subtitle: floor.summary,
    summary: floor.summary,
    objectives: floor.learningObjectives,
    progress: 0,
    locked: false,
    estimatedDuration: getAuthoredFloorDuration(floor),
    lessonCount: floor.rooms.length,
    accent: floorAccentCycle[floorIndex % floorAccentCycle.length],
    status: "available"
  };
}

function toSystemDesignRoom(room: SystemDesignAuthoredRoomContent, roomIndex: number): Omit<Room, "floorId"> {
  return {
    id: room.id,
    roomNumber: roomIndex + 1,
    title: room.title,
    subtitle: room.subtitle,
    objective: room.subtitle,
    objectives: room.objectives,
    topicTags: room.topicTags,
    status: "available",
    progress: 0,
    estimatedDuration: room.estimatedDuration,
    challengeCount: room.questions.length,
    difficulty: room.difficulty,
    accent: roomAccentCycle[roomIndex % roomAccentCycle.length]
  };
}

export const systemDesignFloors: Floor[] = systemDesignCourse.floors.map(toSystemDesignFloor);

export const systemDesignRoomsByFloor: Record<string, Omit<Room, "floorId">[]> =
  systemDesignCourse.floors.reduce<Record<string, Omit<Room, "floorId">[]>>((roomsByFloor, floor) => {
    roomsByFloor[floor.id] = floor.rooms.map(toSystemDesignRoom);
    return roomsByFloor;
  }, {});

export function getSystemDesignRoomsForFloor(floorId: string): Room[] {
  const rooms = systemDesignRoomsByFloor[floorId] ?? [];

  return rooms.map((room) => ({
    ...room,
    floorId
  }));
}

export function getSystemDesignFloorBriefing(floorId: string): FloorBriefing {
  const floorIndex = systemDesignCourse.floors.findIndex((item) => item.id === floorId);
  const article = systemDesignFloorArticles[floorId];

  if (floorIndex === -1 || !article) {
    return {
      id: `${floorId}-briefing`,
      eyebrow: "Floor briefing",
      title: "Briefing unavailable",
      summary: "This floor briefing is not available yet.",
      estimatedReadTime: "1 min",
      topicTags: [],
      articleParagraphs: ["This briefing is missing from the local course content bundle."]
    };
  }

  return {
    id: `${floorId}-briefing`,
    eyebrow: `Floor ${floorIndex + 1} briefing`,
    title: article.title,
    summary: article.summary,
    estimatedReadTime: article.estimatedReadTime,
    topicTags: article.topicTags,
    articleParagraphs: article.articleParagraphs
  };
}

export function getSystemDesignQuestionsForRoom(roomId: string): Question[] {
  return systemDesignQuestionsByRoom[roomId] ?? [];
}

export function getSystemDesignRoomBriefing(roomId: string): FloorBriefing | null {
  const room = systemDesignAuthoredRoomContentByRoom[roomId];
  const reading = systemDesignRoomReadingsByRoom[roomId];

  if (!room || !reading) {
    return null;
  }

  return {
    id: reading.id,
    eyebrow: "Room briefing",
    title: reading.title,
    summary: reading.summary,
    estimatedReadTime: reading.estimatedReadTime,
    topicTags: reading.topicTags,
    articleParagraphs: reading.articleParagraphs
  };
}
