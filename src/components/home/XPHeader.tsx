import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  achievementCount: number;
  dailyGoalXp: number;
  dailyXp: number;
  xp: number;
  streak: number;
};

export function XPHeader({ achievementCount, dailyGoalXp, dailyXp, xp, streak }: Props) {
  const dailyPercent = dailyGoalXp === 0 ? 0 : Math.round((dailyXp / dailyGoalXp) * 100);

  return (
    <SafeAreaView pointerEvents="box-none" style={styles.safeArea}>
      <Animated.View entering={FadeInDown.duration(520).springify()} style={styles.container}>
        <View>
          <Text style={styles.eyebrow}>BYTEWISE TOWER</Text>
          <Text style={styles.title}>Ascend your path</Text>
          <View style={styles.goalRow}>
            <View style={styles.goalTrack}>
              <View style={[styles.goalFill, { width: `${Math.min(dailyPercent, 100)}%` }]} />
            </View>
            <Text style={styles.goalText}>{dailyPercent}% daily</Text>
          </View>
        </View>
        <View style={styles.stats}>
          <LinearGradient colors={gradients.bluePurple} style={styles.statPill}>
            <Ionicons color={colors.text.inverse} name="flash" size={16} />
            <Text style={styles.statText}>{xp.toLocaleString()}</Text>
          </LinearGradient>
          <View style={styles.streakPill}>
            <Ionicons color={colors.accent.gold} name="flame" size={16} />
            <Text style={styles.streakText}>{streak}</Text>
          </View>
          <View style={styles.badgePill}>
            <Ionicons color={colors.accent.emerald} name="ribbon" size={15} />
            <Text style={styles.badgeText}>{achievementCount}</Text>
          </View>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10
  },
  container: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    borderRadius: radius.xl,
    backgroundColor: "rgba(7,13,27,0.72)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...shadows.card
  },
  eyebrow: {
    color: colors.accent.electric,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  title: {
    marginTop: 2,
    color: colors.text.primary,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "900",
    letterSpacing: 0
  },
  stats: {
    alignItems: "flex-end",
    gap: 6
  },
  statPill: {
    minWidth: 86,
    height: 34,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5
  },
  statText: {
    color: colors.text.inverse,
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  },
  streakPill: {
    minWidth: 58,
    height: 30,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.38)",
    backgroundColor: "rgba(255,211,106,0.1)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5
  },
  streakText: {
    color: colors.text.primary,
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  },
  badgePill: {
    minWidth: 58,
    height: 30,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(53,242,164,0.36)",
    backgroundColor: "rgba(53,242,164,0.1)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5
  },
  badgeText: {
    color: colors.text.primary,
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  },
  goalRow: {
    marginTop: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  goalTrack: {
    width: 96,
    height: 7,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.1)",
    overflow: "hidden"
  },
  goalFill: {
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.accent.emerald
  },
  goalText: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  }
});
