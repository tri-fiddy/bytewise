import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from "react-native-reanimated";

import { colors, radius, spacing, typography } from "@/theme";
import { SortableToken } from "@/types/question";

const SORT_RELEASE_SPRING = {
  duration: 150,
  dampingRatio: 0.92,
  overshootClamping: true
};
const SORT_ROW_SPRING = { damping: 17, stiffness: 230 };
const SORT_SCALE_SPRING = { damping: 14, stiffness: 220 };

type Props = {
  activeDrag?: {
    id: string;
    startIndex: number;
    targetIndex: number;
  } | null;
  count: number;
  disabled?: boolean;
  index: number;
  item: SortableToken;
  rowStep: number;
  validationState?: "idle" | "correct" | "wrong";
  onDragEnd: (itemId: string) => void;
  onDragIntentEnd: () => void;
  onDragIntentStart: () => void;
  onDragMove: (itemId: string, targetIndex: number) => void;
  onDragStart: (itemId: string, index: number) => void;
};

export function SortableItem({
  activeDrag,
  count,
  disabled,
  index,
  item,
  rowStep,
  validationState = "idle",
  onDragEnd,
  onDragIntentEnd,
  onDragIntentStart,
  onDragMove,
  onDragStart
}: Props) {
  const dragging = useSharedValue(0);
  const lastTargetIndex = useSharedValue(index);
  const settling = useSharedValue(0);
  const startIndex = useSharedValue(index);
  const translateY = useSharedValue(0);

  useEffect(() => {
    if (!activeDrag || activeDrag.id !== item.id) {
      translateY.value = 0;
      settling.value = 0;
    }
  }, [activeDrag, item.id, settling, translateY]);

  const gesture = Gesture.Pan()
    .enabled(!disabled)
    .activateAfterLongPress(120)
    .onTouchesDown(() => {
      runOnJS(onDragIntentStart)();
    })
    .onTouchesUp(() => {
      runOnJS(onDragIntentEnd)();
    })
    .onTouchesCancelled(() => {
      runOnJS(onDragIntentEnd)();
    })
    .onStart(() => {
      dragging.value = 1;
      startIndex.value = index;
      lastTargetIndex.value = index;
      runOnJS(onDragStart)(item.id, index);
    })
    .onUpdate((event) => {
      translateY.value = event.translationY;
      const targetIndex = Math.max(0, Math.min(count - 1, Math.round(startIndex.value + event.translationY / rowStep)));

      if (targetIndex !== lastTargetIndex.value) {
        lastTargetIndex.value = targetIndex;
        runOnJS(onDragMove)(item.id, targetIndex);
      }
    })
    .onFinalize(() => {
      const targetOffset = (lastTargetIndex.value - startIndex.value) * rowStep;

      dragging.value = 0;
      settling.value = 1;
      translateY.value = withSpring(targetOffset, SORT_RELEASE_SPRING, (finished) => {
        if (!finished) {
          return;
        }

        runOnJS(onDragEnd)(item.id);
      });
    });

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: dragging.value || (settling.value && activeDrag?.id === item.id) ? 0.96 : 1,
    transform: [
      {
        translateY: (() => {
          if (dragging.value || settling.value) {
            return activeDrag?.id === item.id ? translateY.value : 0;
          }

          if (!activeDrag || activeDrag.id === item.id) {
            return 0;
          }

          if (activeDrag.targetIndex > activeDrag.startIndex && index > activeDrag.startIndex && index <= activeDrag.targetIndex) {
            return withSpring(-rowStep, SORT_ROW_SPRING);
          }

          if (activeDrag.targetIndex < activeDrag.startIndex && index < activeDrag.startIndex && index >= activeDrag.targetIndex) {
            return withSpring(rowStep, SORT_ROW_SPRING);
          }

          return withSpring(0, SORT_ROW_SPRING);
        })()
      },
      {
        scale: withSpring(dragging.value || (settling.value && activeDrag?.id === item.id) ? 1.035 : 1, SORT_SCALE_SPRING)
      }
    ],
    zIndex: dragging.value || (settling.value && activeDrag?.id === item.id) ? 20 : 0
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.item, styles[validationState], animatedStyle]}>
        <View style={styles.handle}>
          <Ionicons color={colors.text.secondary} name="reorder-three" size={22} />
        </View>
        <Text style={styles.label}>{item.label}</Text>
        <Ionicons color={colors.text.muted} name="hand-left" size={18} />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  item: {
    minHeight: 62,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.075)",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  idle: {},
  correct: {
    borderColor: "rgba(53,242,164,0.72)",
    backgroundColor: "rgba(53,242,164,0.14)"
  },
  wrong: {
    borderColor: "rgba(255,93,125,0.76)",
    backgroundColor: "rgba(255,93,125,0.13)"
  },
  handle: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    alignItems: "center",
    justifyContent: "center"
  },
  label: {
    flex: 1,
    color: colors.text.primary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "800",
    letterSpacing: 0
  }
});
