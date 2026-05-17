import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

import { colors, radius, spacing, typography } from "@/theme";
import { MultipleChoiceOption } from "@/types/question";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type AnswerState = "idle" | "selected" | "correct" | "wrong" | "dimmed";

type Props = {
  option: MultipleChoiceOption;
  state: AnswerState;
  disabled?: boolean;
  onPress: (optionId: string) => void;
};

export const AnswerButton = memo(function AnswerButton({ option, state, disabled, onPress }: Props) {
  const press = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - press.value * 0.025 }]
  }));

  const iconName = state === "correct" ? "checkmark" : state === "wrong" ? "close" : "ellipse-outline";

  return (
    <AnimatedPressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={() => onPress(option.id)}
      onPressIn={() => {
        press.value = withSpring(1, { damping: 12, stiffness: 260 });
      }}
      onPressOut={() => {
        press.value = withSpring(0, { damping: 14, stiffness: 240 });
      }}
      style={[styles.button, styles[state], animatedStyle]}
    >
      <View style={[styles.iconWrap, styles[`${state}Icon` as keyof typeof styles]]}>
        <Ionicons color={state === "wrong" ? colors.accent.danger : state === "correct" ? colors.accent.emerald : colors.text.secondary} name={iconName} size={18} />
      </View>
      <Text style={[styles.label, state === "dimmed" && styles.dimmedText]}>{option.label}</Text>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  button: {
    minHeight: 64,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.07)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  idle: {},
  selected: {
    borderColor: colors.border.bright,
    backgroundColor: "rgba(70,240,255,0.12)"
  },
  correct: {
    borderColor: "rgba(53,242,164,0.72)",
    backgroundColor: "rgba(53,242,164,0.15)"
  },
  wrong: {
    borderColor: "rgba(255,93,125,0.76)",
    backgroundColor: "rgba(255,93,125,0.13)"
  },
  dimmed: {
    opacity: 0.52
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    alignItems: "center",
    justifyContent: "center"
  },
  idleIcon: {},
  selectedIcon: {
    borderColor: colors.border.bright
  },
  correctIcon: {
    borderColor: "rgba(53,242,164,0.72)"
  },
  wrongIcon: {
    borderColor: "rgba(255,93,125,0.76)"
  },
  dimmedIcon: {},
  label: {
    flex: 1,
    color: colors.text.primary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "800",
    letterSpacing: 0
  },
  dimmedText: {
    color: colors.text.muted
  }
});
