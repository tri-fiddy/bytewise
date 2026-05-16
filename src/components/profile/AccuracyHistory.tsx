import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import type { LessonAttemptHistoryItem } from "@/state/progressStore";
import { colors, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  attempts: LessonAttemptHistoryItem[];
};

export function AccuracyHistory({ attempts }: Props) {
  const recentAttempts = attempts.slice(0, 4);
  const averageAccuracy = recentAttempts.length === 0
    ? 100
    : Math.round(recentAttempts.reduce((sum, attempt) => sum + attempt.accuracy, 0) / recentAttempts.length);

  return (
    <Animated.View entering={FadeInUp.delay(140).duration(420).springify()} style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.kicker}>ACCURACY</Text>
          <Text style={styles.title}>{averageAccuracy}% recent</Text>
        </View>
        <Ionicons color={colors.accent.emerald} name="analytics" size={24} />
      </View>

      <View style={styles.rows}>
        {recentAttempts.length === 0 ? (
          <View style={styles.emptyRow}>
            <Text style={styles.emptyText}>Perfect starter profile</Text>
          </View>
        ) : recentAttempts.map((attempt) => (
          <View key={attempt.attemptId} style={styles.row}>
            <View style={styles.rowCopy}>
              <Text style={styles.roomTitle} numberOfLines={1}>{attempt.roomTitle}</Text>
              <Text style={styles.roomMeta}>{attempt.xpEarned} XP</Text>
            </View>
            <Text style={styles.accuracy}>{attempt.accuracy}%</Text>
          </View>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(12,21,40,0.88)",
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadows.card
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  kicker: {
    color: colors.accent.emerald,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    marginTop: spacing.xs,
    color: colors.text.primary,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  },
  rows: {
    gap: spacing.sm
  },
  row: {
    minHeight: 58,
    borderRadius: radius.lg,
    backgroundColor: "rgba(255,255,255,0.07)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    gap: spacing.md
  },
  rowCopy: {
    flex: 1
  },
  roomTitle: {
    color: colors.text.primary,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  roomMeta: {
    marginTop: 2,
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  accuracy: {
    color: colors.accent.emerald,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  emptyRow: {
    minHeight: 58,
    borderRadius: radius.lg,
    backgroundColor: "rgba(255,255,255,0.07)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md
  },
  emptyText: {
    color: colors.text.secondary,
    fontSize: typography.size.body,
    fontWeight: "800",
    letterSpacing: 0
  }
});
