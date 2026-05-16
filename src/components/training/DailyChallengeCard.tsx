import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  dailyGoalXp: number;
  dailyXp: number;
  streak: number;
};

export function DailyChallengeCard({ dailyGoalXp, dailyXp, streak }: Props) {
  const percent = dailyGoalXp === 0 ? 0 : Math.min(100, Math.round((dailyXp / dailyGoalXp) * 100));

  return (
    <Animated.View entering={FadeInUp.delay(80).duration(420).springify()} style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconWrap}>
          <Ionicons color={colors.accent.emerald} name="calendar" size={22} />
        </View>
        <Text style={styles.streakText}>{streak} day streak</Text>
      </View>
      <Text style={styles.kicker}>DAILY CHALLENGE</Text>
      <Text style={styles.title}>{dailyXp} / {dailyGoalXp} XP</Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 154,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: "rgba(53,242,164,0.3)",
    backgroundColor: "rgba(12,21,40,0.86)",
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.card
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: "rgba(53,242,164,0.12)",
    alignItems: "center",
    justifyContent: "center"
  },
  streakText: {
    color: colors.text.secondary,
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  },
  kicker: {
    color: colors.accent.emerald,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    color: colors.text.primary,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  },
  track: {
    height: 11,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.1)",
    overflow: "hidden"
  },
  fill: {
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.accent.emerald
  }
});
