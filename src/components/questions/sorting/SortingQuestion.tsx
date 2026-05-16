import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { SortableItem } from "@/components/questions/sorting/SortableItem";
import { colors, radius, spacing, typography } from "@/theme";
import { SortingQuestion as SortingQuestionType } from "@/types/question";

type Props = {
  question: SortingQuestionType;
  disabled?: boolean;
  isAnswered?: boolean;
  onAnswer: (isCorrect: boolean) => void;
};

export function SortingQuestion({ question, disabled, isAnswered, onAnswer }: Props) {
  const initialOrder = useMemo(() => [...question.tokens].reverse(), [question.tokens]);
  const [order, setOrder] = useState(initialOrder);

  const moveItem = (fromIndex: number, direction: -1 | 1) => {
    setOrder((current) => {
      const targetIndex = fromIndex + direction;
      if (targetIndex < 0 || targetIndex >= current.length) {
        return current;
      }

      const next = [...current];
      const [item] = next.splice(fromIndex, 1);
      next.splice(targetIndex, 0, item);
      return next;
    });
  };

  const isCorrect = order.every((item, index) => question.correctOrder[index] === item.id);

  return (
    <View style={styles.stack}>
      <View style={styles.list}>
        {order.map((item, index) => {
          const validationState = !isAnswered ? "idle" : question.correctOrder[index] === item.id ? "correct" : "wrong";

          return (
            <Animated.View key={item.id} entering={FadeInUp.delay(index * 60).duration(320).springify()}>
              <SortableItem
                count={order.length}
                disabled={disabled || isAnswered}
                index={index}
                item={item}
                validationState={validationState}
                onMove={moveItem}
              />
            </Animated.View>
          );
        })}
      </View>

      <Pressable
        accessibilityRole="button"
        disabled={disabled || isAnswered}
        onPress={() => onAnswer(isCorrect)}
        style={[styles.checkButton, (disabled || isAnswered) && styles.checkDisabled]}
      >
        <Text style={[styles.checkText, (disabled || isAnswered) && styles.checkTextDisabled]}>Check Order</Text>
        <Ionicons color={disabled || isAnswered ? colors.text.muted : colors.text.inverse} name="swap-vertical" size={18} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.lg
  },
  list: {
    gap: spacing.sm
  },
  checkButton: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.electric,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm
  },
  checkDisabled: {
    backgroundColor: "rgba(255,255,255,0.08)"
  },
  checkText: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  checkTextDisabled: {
    color: colors.text.muted
  }
});
