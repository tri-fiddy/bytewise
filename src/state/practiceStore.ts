import { create } from "zustand";

import type { MissedQuestionRecord } from "@/features/progress/missedQuestionService";

export type PracticeState = {
  missedQuestions: Record<string, MissedQuestionRecord>;
  recordMissedQuestions: (questions: MissedQuestionRecord[]) => void;
  clearMissedQuestion: (recordId: string) => void;
  clearMissedQuestions: (recordIds: string[]) => void;
};

export const usePracticeStore = create<PracticeState>((set) => ({
  missedQuestions: {},
  recordMissedQuestions: (questions) => set((state) => {
    const missedQuestions = { ...state.missedQuestions };

    questions.forEach((question) => {
      const existingQuestion = missedQuestions[question.id];
      missedQuestions[question.id] = {
        ...question,
        missedCount: (existingQuestion?.missedCount ?? 0) + question.missedCount,
        lastMissedAt: question.lastMissedAt
      };
    });

    return { missedQuestions };
  }),
  clearMissedQuestion: (recordId) => set((state) => {
    const missedQuestions = { ...state.missedQuestions };
    delete missedQuestions[recordId];
    return { missedQuestions };
  }),
  clearMissedQuestions: (recordIds) => set((state) => {
    const missedQuestions = { ...state.missedQuestions };

    recordIds.forEach((recordId) => {
      delete missedQuestions[recordId];
    });

    return { missedQuestions };
  })
}));
