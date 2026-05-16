import { createMissedQuestionRecords, MissedQuestionRecord, MissedQuestionSnapshot } from "@/features/progress/missedQuestionService";
import { calculateLessonXp, LessonXpResult } from "@/features/progress/xpService";
import type { Question } from "@/types/question";
import type { Room } from "@/types/room";

export type LessonAttemptState = {
  id: string;
  floorId: string;
  roomId: string;
  roomTitle: string;
  baseXp: number;
  questions: Question[];
  pendingQuestionIds: string[];
  retryQuestionIds: string[];
  masteredQuestionIds: string[];
  firstAttemptCorrectQuestionIds: string[];
  missedQuestionIds: string[];
  missedQuestionSnapshots: MissedQuestionSnapshot[];
  answerCountsByQuestionId: Record<string, number>;
  totalAnswers: number;
  lastAnswerCorrect?: boolean;
  hasAnsweredCurrent: boolean;
  startedAt: string;
  completedAt?: string;
};

export type LessonResult = {
  attemptId: string;
  floorId: string;
  roomId: string;
  roomTitle: string;
  baseXp: number;
  xpEarned: number;
  xpBreakdown: LessonXpResult;
  accuracy: number;
  correctCount: number;
  firstAttemptCorrectCount: number;
  totalQuestions: number;
  totalAnswers: number;
  missedQuestionIds: string[];
  missedQuestions: MissedQuestionRecord[];
  startedAt: string;
  completedAt: string;
};

function getQuestionById(questions: Question[], questionId?: string) {
  return questions.find((question) => question.id === questionId);
}

export function createLessonAttempt(room: Room, questions: Question[]): LessonAttemptState {
  return {
    id: `${room.id}:${Date.now()}`,
    floorId: room.floorId,
    roomId: room.id,
    roomTitle: room.title,
    baseXp: room.xpReward,
    questions,
    pendingQuestionIds: questions.map((question) => question.id),
    retryQuestionIds: [],
    masteredQuestionIds: [],
    firstAttemptCorrectQuestionIds: [],
    missedQuestionIds: [],
    missedQuestionSnapshots: [],
    answerCountsByQuestionId: {},
    totalAnswers: 0,
    hasAnsweredCurrent: false,
    startedAt: new Date().toISOString()
  };
}

export function getCurrentAttemptQuestion(attempt: LessonAttemptState) {
  return getQuestionById(attempt.questions, attempt.pendingQuestionIds[0]);
}

export function getMasteryProgress(attempt: LessonAttemptState) {
  return {
    current: attempt.masteredQuestionIds.length,
    total: attempt.questions.length
  };
}

export function answerCurrentQuestion(attempt: LessonAttemptState, isCorrect: boolean): LessonAttemptState {
  const currentQuestionId = attempt.pendingQuestionIds[0];
  const currentQuestion = getQuestionById(attempt.questions, currentQuestionId);

  if (!currentQuestion || attempt.hasAnsweredCurrent) {
    return attempt;
  }

  const previousAnswerCount = attempt.answerCountsByQuestionId[currentQuestion.id] ?? 0;
  const answerCountsByQuestionId = {
    ...attempt.answerCountsByQuestionId,
    [currentQuestion.id]: previousAnswerCount + 1
  };
  const firstAttempt = previousAnswerCount === 0;
  const masteredQuestionIds = isCorrect && !attempt.masteredQuestionIds.includes(currentQuestion.id)
    ? [...attempt.masteredQuestionIds, currentQuestion.id]
    : attempt.masteredQuestionIds;
  const firstAttemptCorrectQuestionIds = isCorrect && firstAttempt
    ? [...attempt.firstAttemptCorrectQuestionIds, currentQuestion.id]
    : attempt.firstAttemptCorrectQuestionIds;
  const missedQuestionIds = !isCorrect && !attempt.missedQuestionIds.includes(currentQuestion.id)
    ? [...attempt.missedQuestionIds, currentQuestion.id]
    : attempt.missedQuestionIds;
  const missedQuestionSnapshots = !isCorrect && firstAttempt
    ? [...attempt.missedQuestionSnapshots, { question: currentQuestion, missedAt: new Date().toISOString() }]
    : attempt.missedQuestionSnapshots;
  const retryQuestionIds = !isCorrect
    ? [...attempt.retryQuestionIds, currentQuestion.id]
    : attempt.retryQuestionIds;

  return {
    ...attempt,
    answerCountsByQuestionId,
    firstAttemptCorrectQuestionIds,
    hasAnsweredCurrent: true,
    lastAnswerCorrect: isCorrect,
    masteredQuestionIds,
    missedQuestionIds,
    missedQuestionSnapshots,
    retryQuestionIds,
    totalAnswers: attempt.totalAnswers + 1
  };
}

export function advanceLessonAttempt(attempt: LessonAttemptState): LessonAttemptState {
  if (!attempt.hasAnsweredCurrent) {
    return attempt;
  }

  const [, ...remainingPendingIds] = attempt.pendingQuestionIds;

  if (remainingPendingIds.length > 0) {
    return {
      ...attempt,
      pendingQuestionIds: remainingPendingIds,
      hasAnsweredCurrent: false,
      lastAnswerCorrect: undefined
    };
  }

  if (attempt.retryQuestionIds.length > 0) {
    return {
      ...attempt,
      pendingQuestionIds: attempt.retryQuestionIds,
      retryQuestionIds: [],
      hasAnsweredCurrent: false,
      lastAnswerCorrect: undefined
    };
  }

  return {
    ...attempt,
    pendingQuestionIds: [],
    hasAnsweredCurrent: false,
    lastAnswerCorrect: undefined,
    completedAt: new Date().toISOString()
  };
}

export function isLessonAttemptComplete(attempt: LessonAttemptState) {
  return attempt.questions.length > 0
    && attempt.pendingQuestionIds.length === 0
    && attempt.retryQuestionIds.length === 0
    && attempt.masteredQuestionIds.length === attempt.questions.length;
}

export function getLessonResult(attempt: LessonAttemptState, room: Room): LessonResult {
  const completedAt = attempt.completedAt ?? new Date().toISOString();
  const xpBreakdown = calculateLessonXp({
    baseXp: attempt.baseXp,
    firstAttemptCorrectCount: attempt.firstAttemptCorrectQuestionIds.length,
    totalQuestions: attempt.questions.length
  });

  return {
    attemptId: attempt.id,
    floorId: attempt.floorId,
    roomId: attempt.roomId,
    roomTitle: attempt.roomTitle,
    accuracy: xpBreakdown.accuracy,
    baseXp: attempt.baseXp,
    correctCount: attempt.masteredQuestionIds.length,
    completedAt,
    firstAttemptCorrectCount: attempt.firstAttemptCorrectQuestionIds.length,
    missedQuestionIds: attempt.missedQuestionIds,
    missedQuestions: createMissedQuestionRecords(room, attempt.missedQuestionSnapshots),
    startedAt: attempt.startedAt,
    totalAnswers: attempt.totalAnswers,
    totalQuestions: attempt.questions.length,
    xpBreakdown,
    xpEarned: xpBreakdown.earnedXp
  };
}
