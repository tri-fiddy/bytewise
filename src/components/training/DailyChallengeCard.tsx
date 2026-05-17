import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  lastLearningDate?: string;
  streak: number;
};

export function DailyChallengeCard({ lastLearningDate, streak }: Props) {
  const protectedToday = lastLearningDate === new Date().toISOString().slice(0, 10);

  return (
    <Animated.View entering={FadeInUp.delay(80).duration(420).springify()} style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconWrap}>
          <Ionicons color={colors.accent.emerald} name="calendar" size={22} />
        </View>
        <Text style={styles.streakText}>{streak} day streak</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.kicker}>DAILY CHALLENGE</Text>
        <Text style={styles.title}>{protectedToday ? "Protected" : "Clear one room"}</Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.track}>
          <View style={[styles.fill, { width: protectedToday ? "100%" : "0%" }]} />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 216,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: "rgba(53,242,164,0.3)",
    backgroundColor: "rgba(12,21,40,0.86)",
    padding: spacing.lg,
    justifyContent: "space-between",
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
    flexShrink: 1,
    textAlign: "right",
    color: colors.text.secondary,
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  },
  body: {
    gap: spacing.xs,
    paddingTop: spacing.md,
    paddingBottom: spacing.md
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
  footer: {
    minHeight: 26,
    justifyContent: "center"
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
