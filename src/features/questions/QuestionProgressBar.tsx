import { StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, withTiming } from "react-native-reanimated";

import { colors, radius, spacing, typography } from "@/theme";

type Props = {
  currentIndex: number;
  total: number;
};

export function QuestionProgressBar({ currentIndex, total }: Props) {
  const visibleCount = Math.min(currentIndex + 1, total);
  const progress = total === 0 ? 0 : visibleCount / total;
  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: withTiming(progress, { duration: 260 }) }]
  }), [progress]);

  return (
    <View style={styles.wrap}>
      <View style={styles.copyRow}>
        <Text style={styles.label}>Challenge</Text>
        <Text style={styles.count}>{visibleCount} / {total}</Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm
  },
  copyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  label: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  count: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  track: {
    height: 11,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.09)",
    overflow: "hidden"
  },
  fill: {
    width: "100%",
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.accent.emerald,
    transformOrigin: "left"
  }
});
