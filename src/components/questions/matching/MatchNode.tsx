import { memo } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { colors, radius, spacing, typography } from "@/theme";

type MatchNodeState = "idle" | "active" | "linked" | "correct" | "wrong" | "disabled";

type Props = {
  label: string;
  state?: MatchNodeState;
  onPress?: () => void;
};

export const MatchNode = memo(function MatchNode({ label, state = "idle", onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" disabled={!onPress || state === "disabled"} onPress={onPress} style={[styles.node, styles[state]]}>
      <Text style={[styles.text, state === "disabled" && styles.disabledText]}>{label}</Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  node: {
    minHeight: 54,
    flex: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.075)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: "center",
    justifyContent: "center"
  },
  idle: {},
  active: {
    borderColor: colors.border.bright,
    backgroundColor: "rgba(70,240,255,0.13)"
  },
  linked: {
    borderColor: "rgba(155,92,255,0.54)",
    backgroundColor: "rgba(155,92,255,0.12)"
  },
  correct: {
    borderColor: "rgba(53,242,164,0.72)",
    backgroundColor: "rgba(53,242,164,0.14)"
  },
  wrong: {
    borderColor: "rgba(255,93,125,0.76)",
    backgroundColor: "rgba(255,93,125,0.13)"
  },
  disabled: {
    opacity: 0.52
  },
  text: {
    color: colors.text.primary,
    fontSize: typography.size.label,
    lineHeight: 18,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  disabledText: {
    color: colors.text.muted
  }
});
