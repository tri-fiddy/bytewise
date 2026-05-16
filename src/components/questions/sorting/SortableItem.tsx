import { Pressable, StyleSheet, Text, View } from "react-native";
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

type Props = {
  index: number;
  item: SortableToken;
  count: number;
  disabled?: boolean;
  validationState?: "idle" | "correct" | "wrong";
  onMove: (fromIndex: number, direction: -1 | 1) => void;
};

export function SortableItem({ index, item, count, disabled, validationState = "idle", onMove }: Props) {
  const translateY = useSharedValue(0);

  const gesture = Gesture.Pan()
    .enabled(!disabled)
    .onUpdate((event) => {
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      if (event.translationY < -34 && index > 0) {
        runOnJS(onMove)(index, -1);
      }
      if (event.translationY > 34 && index < count - 1) {
        runOnJS(onMove)(index, 1);
      }
      translateY.value = withSpring(0, { damping: 15, stiffness: 230 });
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }]
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.item, styles[validationState], animatedStyle]}>
        <View style={styles.handle}>
          <Ionicons color={colors.text.secondary} name="reorder-three" size={22} />
        </View>
        <Text style={styles.label}>{item.label}</Text>
        <View style={styles.controls}>
          <Pressable accessibilityRole="button" disabled={disabled || index === 0} onPress={() => onMove(index, -1)} style={styles.iconButton}>
            <Ionicons color={disabled || index === 0 ? colors.text.muted : colors.text.primary} name="chevron-up" size={16} />
          </Pressable>
          <Pressable accessibilityRole="button" disabled={disabled || index === count - 1} onPress={() => onMove(index, 1)} style={styles.iconButton}>
            <Ionicons color={disabled || index === count - 1 ? colors.text.muted : colors.text.primary} name="chevron-down" size={16} />
          </Pressable>
        </View>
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
  },
  controls: {
    gap: 4
  },
  iconButton: {
    width: 30,
    height: 26,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border.soft,
    alignItems: "center",
    justifyContent: "center"
  }
});
