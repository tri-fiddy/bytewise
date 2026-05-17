import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  lastLearningDate?: string;
  streak: number;
};

export function StreakHeader({ lastLearningDate, streak }: Props) {
  const protectedToday = lastLearningDate === new Date().toISOString().slice(0, 10);

  return (
    <SafeAreaView pointerEvents="box-none" style={styles.safeArea}>
      <Animated.View entering={FadeInDown.duration(520).springify()} style={styles.container}>
        <View style={styles.copy}>
          <Text style={styles.eyebrow}>BYTEWISE TOWER</Text>
          <Text style={styles.title}>Ascend your path</Text>
          <Text style={styles.status}>{protectedToday ? "Streak protected today" : "Clear a room to protect today"}</Text>
        </View>
        <LinearGradient colors={gradients.gold} style={styles.streakPill}>
          <Ionicons color={colors.text.inverse} name="flame" size={18} />
          <Text style={styles.streakText}>{streak}</Text>
        </LinearGradient>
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
    gap: spacing.md,
    ...shadows.card
  },
  copy: {
    flex: 1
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
  status: {
    marginTop: spacing.xs,
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  streakPill: {
    minWidth: 74,
    height: 42,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs
  },
  streakText: {
    color: colors.text.inverse,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  }
});
