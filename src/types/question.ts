export type QuestionType = "multiple-choice" | "matching" | "sorting";

export type QuestionBase = {
  id: string;
  type: QuestionType;
  prompt: string;
  explanation?: string;
  xpReward: number;
};

export type MultipleChoiceOption = {
  id: string;
  label: string;
};

export type MultipleChoiceQuestion = QuestionBase & {
  type: "multiple-choice";
  options: MultipleChoiceOption[];
  correctOptionId: string;
};

export type MatchingPair = {
  id: string;
  prompt: string;
  match: string;
};

export type MatchingQuestion = QuestionBase & {
  type: "matching";
  pairs: MatchingPair[];
};

export type SortableToken = {
  id: string;
  label: string;
};

export type SortingQuestion = QuestionBase & {
  type: "sorting";
  tokens: SortableToken[];
  correctOrder: string[];
};

export type Question = MultipleChoiceQuestion | MatchingQuestion | SortingQuestion;
