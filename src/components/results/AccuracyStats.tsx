import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, spacing, typography } from "@/theme";

type Props = {
  accuracy: number;
  correctCount: number;
  totalQuestions: number;
  streak: number;
  dailyXp: number;
  dailyGoalXp: number;
};

export function AccuracyStats({ accuracy, correctCount, dailyGoalXp, dailyXp, streak, totalQuestions }: Props) {
  const dailyProgress = dailyGoalXp === 0 ? 0 : Math.round((dailyXp / dailyGoalXp) * 100);
  const stats = [
    { label: "Accuracy", value: `${accuracy}%`, icon: "analytics" as const, color: colors.accent.electric },
    { label: "Clean Hits", value: `${correctCount}/${totalQuestions}`, icon: "checkmark-circle" as const, color: colors.accent.emerald },
    { label: "Streak", value: `${streak}`, icon: "flame" as const, color: colors.accent.gold },
    { label: "Daily Goal", value: `${dailyProgress}%`, icon: "radio" as const, color: colors.accent.purple }
  ];

  return (
    <Animated.View entering={FadeInUp.delay(160).duration(440).springify()} style={styles.grid}>
      {stats.map((stat) => (
        <View key={stat.label} style={styles.item}>
          <Ionicons color={stat.color} name={stat.icon} size={18} />
          <Text style={styles.value}>{stat.value}</Text>
          <Text style={styles.label}>{stat.label}</Text>
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  item: {
    width: "48%",
    minHeight: 94,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.075)",
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.md
  },
  value: {
    marginTop: spacing.xs,
    color: colors.text.primary,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  label: {
    marginTop: 2,
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0
  }
});
