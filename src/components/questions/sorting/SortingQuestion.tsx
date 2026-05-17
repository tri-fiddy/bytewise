import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { SortableItem } from "@/components/questions/sorting/SortableItem";
import { playHaptic } from "@/services/haptics";
import { colors, radius, spacing, typography } from "@/theme";
import { SortingQuestion as SortingQuestionType } from "@/types/question";

type Props = {
  question: SortingQuestionType;
  disabled?: boolean;
  isAnswered?: boolean;
  onAnswer: (isCorrect: boolean) => void;
  onDragActiveChange?: (active: boolean) => void;
};

const ROW_STEP = 70;

type DragState = {
  id: string;
  startIndex: number;
  targetIndex: number;
};

function moveTokenToIndex(current: SortingQuestionType["tokens"], itemId: string, targetIndex: number) {
  const fromIndex = current.findIndex((item) => item.id === itemId);

  if (fromIndex === -1 || fromIndex === targetIndex) {
    return current;
  }

  const next = [...current];
  const [item] = next.splice(fromIndex, 1);
  next.splice(targetIndex, 0, item);
  return next;
}

export function SortingQuestion({ question, disabled, isAnswered, onAnswer, onDragActiveChange }: Props) {
  const initialOrder = useMemo(() => [...question.tokens].reverse(), [question.tokens]);
  const [order, setOrder] = useState(initialOrder);
  const [activeDrag, setActiveDrag] = useState<DragState | null>(null);
  const dragStateRef = useRef<DragState | null>(null);
  const orderRef = useRef(initialOrder);

  useEffect(() => {
    orderRef.current = initialOrder;
    setOrder(initialOrder);
    setActiveDrag(null);
    dragStateRef.current = null;
    onDragActiveChange?.(false);
    // Reset only when the learner reaches a different sorting challenge.
    // The current visual order must survive feedback renders before submit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  const moveItemToIndex = useCallback((itemId: string, targetIndex: number) => {
    const dragState = dragStateRef.current;
    if (!dragState || dragState.id !== itemId) {
      return;
    }

    const boundedTargetIndex = Math.max(0, Math.min(order.length - 1, targetIndex));

    if (dragState.targetIndex === boundedTargetIndex) {
      return;
    }

    const nextDragState = { ...dragState, targetIndex: boundedTargetIndex };

    dragStateRef.current = nextDragState;
    setActiveDrag(nextDragState);
    playHaptic("selection");
  }, [order.length]);

  const startDrag = useCallback((itemId: string, index: number) => {
    const nextDragState = { id: itemId, startIndex: index, targetIndex: index };
    dragStateRef.current = nextDragState;
    setActiveDrag(nextDragState);
    onDragActiveChange?.(true);
    playHaptic("softImpact");
  }, [onDragActiveChange]);

  const endDrag = useCallback((itemId: string, targetIndex: number) => {
    const dragState = dragStateRef.current;
    if (dragState?.id !== itemId) {
      return;
    }

    const boundedTargetIndex = Math.max(0, Math.min(order.length - 1, targetIndex));
    const nextOrder = moveTokenToIndex(orderRef.current, itemId, boundedTargetIndex);

    orderRef.current = nextOrder;
    setOrder(nextOrder);
    dragStateRef.current = null;
    setActiveDrag(null);
    onDragActiveChange?.(false);
    playHaptic("selection");
  }, [onDragActiveChange, order.length]);

  const handleDragIntentEnd = useCallback(() => {
    if (!dragStateRef.current) {
      onDragActiveChange?.(false);
    }
  }, [onDragActiveChange]);

  const handleDragIntentStart = useCallback(() => {
    onDragActiveChange?.(true);
  }, [onDragActiveChange]);

  const handleCheckOrder = useCallback(() => {
    const submittedOrder = orderRef.current;
    const submittedOrderIsCorrect = submittedOrder.every((item, index) => question.correctOrder[index] === item.id);

    onAnswer(submittedOrderIsCorrect);
  }, [onAnswer, question.correctOrder]);

  return (
    <View style={styles.stack}>
      <View style={styles.list}>
        {order.map((item, index) => {
          const validationState = !isAnswered ? "idle" : question.correctOrder[index] === item.id ? "correct" : "wrong";
          const isActiveDragItem = activeDrag?.id === item.id;

          return (
            <Animated.View
              key={item.id}
              entering={FadeInUp.delay(index * 60).duration(320).springify()}
              style={isActiveDragItem && styles.activeRow}
            >
              <SortableItem
                activeDrag={activeDrag}
                count={order.length}
                disabled={disabled || isAnswered}
                index={index}
                item={item}
                rowStep={ROW_STEP}
                validationState={validationState}
                onDragEnd={endDrag}
                onDragIntentEnd={handleDragIntentEnd}
                onDragIntentStart={handleDragIntentStart}
                onDragMove={moveItemToIndex}
                onDragStart={startDrag}
              />
            </Animated.View>
          );
        })}
      </View>

      <Pressable
        accessibilityRole="button"
        disabled={disabled || isAnswered}
        onPress={handleCheckOrder}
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
  activeRow: {
    zIndex: 10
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
