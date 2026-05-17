import { memo } from "react";

import { MatchingQuestion } from "@/components/questions/matching/MatchingQuestion";
import { MultipleChoiceQuestion } from "@/components/questions/multiple-choice/MultipleChoiceQuestion";
import { SortingQuestion } from "@/components/questions/sorting/SortingQuestion";
import { Question } from "@/types/question";

type Props = {
  disabled?: boolean;
  isAnswered?: boolean;
  question: Question;
  selectedOptionId?: string;
  onAnswer: (isCorrect: boolean, answerId?: string) => void;
  onSortingDragActiveChange?: (active: boolean) => void;
};

export const QuestionRenderer = memo(function QuestionRenderer({ disabled, isAnswered, question, selectedOptionId, onAnswer, onSortingDragActiveChange }: Props) {
  switch (question.type) {
    case "multiple-choice":
      return (
        <MultipleChoiceQuestion
          disabled={disabled}
          isAnswered={isAnswered}
          question={question}
          selectedOptionId={selectedOptionId}
          onAnswer={(isCorrect, optionId) => onAnswer(isCorrect, optionId)}
        />
      );
    case "matching":
      return <MatchingQuestion disabled={disabled} isAnswered={isAnswered} question={question} onAnswer={onAnswer} />;
    case "sorting":
      return (
        <SortingQuestion
          disabled={disabled}
          isAnswered={isAnswered}
          question={question}
          onAnswer={onAnswer}
          onDragActiveChange={onSortingDragActiveChange}
        />
      );
    default:
      return null;
  }
});
