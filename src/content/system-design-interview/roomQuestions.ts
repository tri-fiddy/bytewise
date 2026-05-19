import roomContentSource from "@/content/system-design-interview/roomContent.json";
import type { Question } from "@/types/question";
import type { Room } from "@/types/room";

export type SystemDesignAuthoredCourseContent = {
  id: string;
  title: string;
  learningObjectives: string[];
  sourcePolicy: string;
  floors: SystemDesignAuthoredFloorContent[];
};

export type SystemDesignAuthoredFloorContent = {
  id: string;
  title: string;
  summary: string;
  learningObjectives: string[];
  rooms: SystemDesignAuthoredRoomContent[];
};

export type SystemDesignRoomReading = {
  id: string;
  title: string;
  summary: string;
  estimatedReadTime: string;
  topicTags: string[];
  articleParagraphs: string[];
};

export type SystemDesignAuthoredRoomContent = {
  id: string;
  title: string;
  subtitle: string;
  objectives: string[];
  estimatedDuration: string;
  difficulty: Room["difficulty"];
  topicTags: string[];
  optionalReading: SystemDesignRoomReading;
  questions: Question[];
};

type SystemDesignAuthoredContentBundle = {
  courses: SystemDesignAuthoredCourseContent[];
};

export const systemDesignAuthoredContentBundle = roomContentSource as SystemDesignAuthoredContentBundle;

export const systemDesignAuthoredRoomContentByRoom: Record<string, SystemDesignAuthoredRoomContent> =
  systemDesignAuthoredContentBundle.courses.reduce<Record<string, SystemDesignAuthoredRoomContent>>((roomsById, course) => {
    course.floors.forEach((floor) => {
      floor.rooms.forEach((room) => {
        roomsById[room.id] = room;
      });
    });

    return roomsById;
  }, {});

export const systemDesignAuthoredFloorContentByFloor: Record<string, SystemDesignAuthoredFloorContent> =
  systemDesignAuthoredContentBundle.courses.reduce<Record<string, SystemDesignAuthoredFloorContent>>((floorsById, course) => {
    course.floors.forEach((floor) => {
      floorsById[floor.id] = floor;
    });

    return floorsById;
  }, {});

export const systemDesignQuestionsByRoom: Record<string, Question[]> = Object.fromEntries(
  Object.entries(systemDesignAuthoredRoomContentByRoom).map(([roomId, roomContent]) => [roomId, roomContent.questions])
);

export const systemDesignRoomReadingsByRoom: Record<string, SystemDesignRoomReading> = Object.fromEntries(
  Object.entries(systemDesignAuthoredRoomContentByRoom).map(([roomId, roomContent]) => [roomId, roomContent.optionalReading])
);
