import { useCallback } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

import { AnswerButton } from "@/components/questions/multiple-choice/AnswerButton";
import { spacing } from "@/theme";
import { MultipleChoiceQuestion as MultipleChoiceQuestionType } from "@/types/question";

type Props = {
  question: MultipleChoiceQuestionType;
  disabled?: boolean;
  selectedOptionId?: string;
  isAnswered?: boolean;
  onAnswer: (isCorrect: boolean, optionId: string) => void;
};

export function MultipleChoiceQuestion({ question, disabled, selectedOptionId, isAnswered, onAnswer }: Props) {
  const handlePressOption = useCallback((optionId: string) => {
    onAnswer(optionId === question.correctOptionId, optionId);
  }, [onAnswer, question.correctOptionId]);

  return (
    <View style={styles.stack}>
      {question.options.map((option, index) => {
        const isSelected = option.id === selectedOptionId;
        const isCorrect = option.id === question.correctOptionId;
        const state = !isAnswered
          ? isSelected
            ? "selected"
            : "idle"
          : isCorrect
            ? "correct"
            : isSelected
              ? "wrong"
              : "dimmed";

        return (
          <Animated.View key={option.id} entering={FadeInUp.delay(index * 55).duration(320).springify()}>
            <AnswerButton
              disabled={disabled || isAnswered}
              option={option}
              state={state}
              onPress={handlePressOption}
            />
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.md
  }
});
