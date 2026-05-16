import type { Question, QuestionType } from "@/types/question";
import type { Room } from "@/types/room";

export type MissedQuestionRecord = {
  id: string;
  questionId: string;
  roomId: string;
  floorId: string;
  roomTitle: string;
  prompt: string;
  explanation?: string;
  type: QuestionType;
  missedCount: number;
  lastMissedAt: string;
};

export type MissedQuestionSnapshot = {
  question: Question;
  missedAt: string;
};

export function getMissedQuestionRecordId(roomId: string, questionId: string) {
  return `${roomId}:${questionId}`;
}

export function createMissedQuestionRecords(room: Room, snapshots: MissedQuestionSnapshot[]): MissedQuestionRecord[] {
  const uniqueSnapshots = new Map<string, MissedQuestionSnapshot>();

  snapshots.forEach((snapshot) => {
    uniqueSnapshots.set(snapshot.question.id, snapshot);
  });

  return Array.from(uniqueSnapshots.values()).map(({ question, missedAt }) => ({
    id: getMissedQuestionRecordId(room.id, question.id),
    questionId: question.id,
    roomId: room.id,
    floorId: room.floorId,
    roomTitle: room.title,
    prompt: question.prompt,
    explanation: question.explanation,
    type: question.type,
    missedCount: 1,
    lastMissedAt: missedAt
  }));
}
