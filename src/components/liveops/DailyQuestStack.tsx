import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, shadows, spacing, typography } from "@/theme";
import type { DailyQuestProgress } from "@/types/liveOps";

type Props = {
  quests: DailyQuestProgress[];
};

function formatQuestProgress(quest: DailyQuestProgress) {
  return `${Math.min(quest.current, quest.target)} / ${quest.target}`;
}

export function DailyQuestStack({ quests }: Props) {
  const completedCount = quests.filter((quest) => quest.completed).length;

  return (
    <Animated.View entering={FadeInUp.delay(80).duration(420).springify()} style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.kicker}>DAILY QUESTS</Text>
          <Text style={styles.title}>{completedCount} / {quests.length} cleared</Text>
        </View>
        <View style={styles.headerIcon}>
          <Ionicons color={colors.accent.electric} name="sparkles" size={23} />
        </View>
      </View>

      <View style={styles.questList}>
        {quests.map((quest) => {
          const percent = Math.round(quest.progress * 100);

          return (
            <View key={quest.id} style={styles.questRow}>
              <View style={[styles.questIcon, quest.completed && styles.questIconComplete]}>
                <Ionicons
                  color={quest.completed ? colors.text.inverse : colors.accent.emerald}
                  name={quest.completed ? "checkmark" : "ellipse"}
                  size={15}
                />
              </View>
              <View style={styles.questCopy}>
                <View style={styles.questTitleRow}>
                  <Text style={styles.questTitle} numberOfLines={1}>{quest.title}</Text>
                  <Text style={styles.questReward}>+{quest.rewardXp} XP</Text>
                </View>
                <Text style={styles.questSubtitle} numberOfLines={1}>{quest.subtitle}</Text>
                <View style={styles.track}>
                  <View style={[styles.fill, { width: `${percent}%` }]} />
                </View>
              </View>
              <Text style={styles.questProgress}>{formatQuestProgress(quest)}</Text>
            </View>
          );
        })}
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
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md
  },
  kicker: {
    color: colors.accent.electric,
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
  headerIcon: {
    width: 46,
    height: 46,
    borderRadius: radius.lg,
    backgroundColor: "rgba(70,240,255,0.12)",
    alignItems: "center",
    justifyContent: "center"
  },
  questList: {
    gap: spacing.sm
  },
  questRow: {
    minHeight: 78,
    borderRadius: radius.lg,
    backgroundColor: "rgba(255,255,255,0.07)",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md
  },
  questIcon: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(53,242,164,0.36)",
    backgroundColor: "rgba(53,242,164,0.1)",
    alignItems: "center",
    justifyContent: "center"
  },
  questIconComplete: {
    borderColor: colors.accent.emerald,
    backgroundColor: colors.accent.emerald
  },
  questCopy: {
    flex: 1,
    gap: 4
  },
  questTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  questTitle: {
    flex: 1,
    color: colors.text.primary,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  questReward: {
    color: colors.accent.gold,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  questSubtitle: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  questProgress: {
    width: 48,
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    textAlign: "right",
    letterSpacing: 0
  },
  track: {
    height: 6,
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
