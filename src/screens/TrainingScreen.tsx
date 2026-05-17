import { useMemo } from "react";
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useShallow } from "zustand/react/shallow";

import { DailyQuestStack } from "@/components/liveops/DailyQuestStack";
import { LiveEventBanner } from "@/components/liveops/LiveEventBanner";
import { DailyChallengeCard } from "@/components/training/DailyChallengeCard";
import { MistakePracticeCard } from "@/components/training/MistakePracticeCard";
import { TimedMatchCard } from "@/components/training/TimedMatchCard";
import { AmbientBackground } from "@/components/home/AmbientBackground";
import { getDailyQuestProgress, getLiveEventProgress } from "@/features/liveops/liveOpsSelectors";
import { usePracticeStore } from "@/state/practiceStore";
import { useProgressStore } from "@/state/progressStore";
import { colors, radius, shadows, spacing, typography } from "@/theme";

export function TrainingScreen() {
  const { width } = useWindowDimensions();
  const { dailyGoalXp, dailyXp, roomResults, streak, xp } = useProgressStore(
    useShallow((state) => ({
      dailyGoalXp: state.dailyGoalXp,
      dailyXp: state.dailyXp,
      roomResults: state.roomResults,
      xp: state.xp,
      streak: state.streak
    }))
  );
  const missedQuestionMap = usePracticeStore((state) => state.missedQuestions);
  const sortedMisses = useMemo(
    () => Object.values(missedQuestionMap).sort((first, second) => second.lastMissedAt.localeCompare(first.lastMissedAt)),
    [missedQuestionMap]
  );
  const liveOpsInput = useMemo(() => ({
    dailyXp,
    missedQuestionCount: sortedMisses.length,
    roomResults,
    streak,
    xp
  }), [dailyXp, roomResults, sortedMisses.length, streak, xp]);
  const dailyQuests = useMemo(() => getDailyQuestProgress(liveOpsInput), [liveOpsInput]);
  const liveEvent = useMemo(() => getLiveEventProgress(liveOpsInput), [liveOpsInput]);
  const topMiss = sortedMisses[0];
  const isWide = width >= 780;

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <Animated.View entering={FadeInDown.duration(420).springify()} style={styles.header}>
            <View style={styles.headerIcon}>
              <Ionicons color={colors.accent.electric} name="barbell" size={25} />
            </View>
            <View style={styles.headerCopy}>
              <Text style={styles.kicker}>TRAINING</Text>
              <Text style={styles.title}>Sharpen the misses</Text>
            </View>
          </Animated.View>

          <LiveEventBanner event={liveEvent} />
          <DailyQuestStack quests={dailyQuests} />

          <View style={[styles.trainingGrid, isWide && styles.trainingGridWide]}>
            <View style={styles.gridColumn}>
              <MistakePracticeCard missedCount={sortedMisses.length} topPrompt={topMiss?.prompt} />
              <DailyChallengeCard dailyGoalXp={dailyGoalXp} dailyXp={dailyXp} streak={streak} />
            </View>

            <View style={styles.gridColumn}>
              <TimedMatchCard />
              <View style={styles.weakTopics}>
                <Text style={styles.sectionLabel}>WEAK SIGNALS</Text>
                {sortedMisses.slice(0, 3).map((question) => (
                  <View key={question.id} style={styles.topicRow}>
                    <View style={styles.topicIcon}>
                      <Ionicons color={colors.accent.purple} name="pulse" size={17} />
                    </View>
                    <View style={styles.topicCopy}>
                      <Text style={styles.topicTitle} numberOfLines={1}>{question.roomTitle}</Text>
                      <Text style={styles.topicMeta}>{question.missedCount} miss{question.missedCount === 1 ? "" : "es"}</Text>
                    </View>
                  </View>
                ))}
                {sortedMisses.length === 0 ? (
                  <View style={styles.topicRow}>
                    <View style={styles.topicIcon}>
                      <Ionicons color={colors.accent.emerald} name="checkmark" size={17} />
                    </View>
                    <View style={styles.topicCopy}>
                      <Text style={styles.topicTitle}>No weak signals</Text>
                      <Text style={styles.topicMeta}>Clean recent runs</Text>
                    </View>
                  </View>
                ) : null}
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  },
  safeArea: {
    flex: 1
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 124,
    gap: spacing.lg
  },
  header: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.bright,
    backgroundColor: "rgba(70,240,255,0.1)",
    alignItems: "center",
    justifyContent: "center"
  },
  headerCopy: {
    flex: 1
  },
  kicker: {
    color: colors.accent.electric,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    marginTop: 2,
    color: colors.text.primary,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "900",
    letterSpacing: 0
  },
  trainingGrid: {
    gap: spacing.lg
  },
  trainingGridWide: {
    flexDirection: "row",
    alignItems: "flex-start"
  },
  gridColumn: {
    flex: 1,
    gap: spacing.lg
  },
  weakTopics: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(12,21,40,0.82)",
    padding: spacing.lg,
    gap: spacing.sm,
    ...shadows.card
  },
  sectionLabel: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  topicRow: {
    minHeight: 64,
    borderRadius: radius.lg,
    backgroundColor: "rgba(255,255,255,0.07)",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.md
  },
  topicIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: "rgba(155,92,255,0.13)",
    alignItems: "center",
    justifyContent: "center"
  },
  topicCopy: {
    flex: 1
  },
  topicTitle: {
    color: colors.text.primary,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  topicMeta: {
    marginTop: 2,
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  }
});
