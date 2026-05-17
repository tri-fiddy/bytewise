import { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming
} from "react-native-reanimated";

import { AccuracyStats } from "@/components/results/AccuracyStats";
import { RankBadge } from "@/components/results/RankBadge";
import { XPExplosion } from "@/components/results/XPExplosion";
import {
  advanceLessonAttempt,
  answerCurrentQuestion,
  createLessonAttempt,
  getCurrentAttemptQuestion,
  getLessonResult,
  getMasteryProgress,
  isLessonAttemptComplete,
  LessonResult
} from "@/features/progress/lessonAttemptService";
import { QuestionProgressBar } from "@/features/questions/QuestionProgressBar";
import { QuestionRenderer } from "@/features/questions/QuestionRenderer";
import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { usePracticeStore } from "@/state/practiceStore";
import { useProgressStore } from "@/state/progressStore";
import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import { Question } from "@/types/question";
import { Room } from "@/types/room";

type FeedbackState = "idle" | "correct" | "wrong";

type Props = {
  questions: Question[];
  room: Room;
  onComplete?: () => void;
  onExit: () => void;
  onRequestExit?: () => void;
};

export function QuestionEngine({ questions, room, onComplete, onExit, onRequestExit }: Props) {
  const completeRoom = useProgressStore((state) => state.completeRoom);
  const recordMissedQuestions = usePracticeStore((state) => state.recordMissedQuestions);
  const streak = useProgressStore((state) => state.streak);
  const dailyXp = useProgressStore((state) => state.dailyXp);
  const dailyGoalXp = useProgressStore((state) => state.dailyGoalXp);
  const achievementCount = useProgressStore((state) => state.unlockedAchievementIds.length);
  const [attempt, setAttempt] = useState(() => createLessonAttempt(room, questions));
  const [feedback, setFeedback] = useState<FeedbackState>("idle");
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | undefined>();
  const [result, setResult] = useState<LessonResult | null>(null);
  const [complete, setComplete] = useState(false);
  const [sortingDragActive, setSortingDragActive] = useState(false);
  const feedbackFlash = useSharedValue(0);

  const currentQuestion = getCurrentAttemptQuestion(attempt);
  const masteryProgress = getMasteryProgress(attempt);
  const accuracy = result?.accuracy ?? (questions.length === 0 ? 0 : Math.round((attempt.firstAttemptCorrectQuestionIds.length / questions.length) * 100));
  const earnedXp = result?.xpEarned ?? 0;
  const correctCount = result?.correctCount ?? masteryProgress.current;
  const retryCount = useMemo(() => new Set([
    ...attempt.retryQuestionIds,
    ...attempt.pendingQuestionIds.filter((questionId) => attempt.missedQuestionIds.includes(questionId))
  ]).size, [attempt.missedQuestionIds, attempt.pendingQuestionIds, attempt.retryQuestionIds]);
  const questionTransitionKey = `${currentQuestion?.id ?? "complete"}:${attempt.totalAnswers}:${attempt.pendingQuestionIds.length}`;

  useEffect(() => {
    if (feedback === "idle") {
      feedbackFlash.value = 0;
      return;
    }

    feedbackFlash.value = withSequence(
      withTiming(1, { duration: 120 }),
      withTiming(0, { duration: 520 })
    );
  }, [feedback, feedbackFlash]);

  const feedbackFlashStyle = useAnimatedStyle(() => ({
    opacity: interpolate(feedbackFlash.value, [0, 1], [0, feedback === "correct" ? 0.22 : 0.16])
  }));

  const handleAnswer = useCallback((isCorrect: boolean, answerId?: string) => {
    if (feedback !== "idle" || complete) {
      return;
    }

    setSelectedAnswerId(answerId);
    setFeedback(isCorrect ? "correct" : "wrong");
    playHaptic(isCorrect ? "success" : "error");
    playSoundFx(isCorrect ? "correct" : "wrong");

    setAttempt((currentAttempt) => answerCurrentQuestion(currentAttempt, isCorrect));
  }, [complete, feedback]);

  const handleContinue = useCallback(() => {
    playHaptic("selection");
    playSoundFx("tap");

    const nextAttempt = advanceLessonAttempt(attempt);

    if (isLessonAttemptComplete(nextAttempt)) {
      const lessonResult = getLessonResult(nextAttempt, room);
      completeRoom(lessonResult);
      recordMissedQuestions(lessonResult.missedQuestions);
      setAttempt(nextAttempt);
      setResult(lessonResult);
      setComplete(true);
      onComplete?.();
      playHaptic("success");
      playSoundFx("complete");
      return;
    }

    setAttempt(nextAttempt);
    setFeedback("idle");
    setSelectedAnswerId(undefined);
  }, [attempt, completeRoom, onComplete, questions.length, recordMissedQuestions, room]);

  const handleRequestExit = useCallback(() => {
    playHaptic("selection");
    playSoundFx("tap");
    (onRequestExit ?? onExit)();
  }, [onExit, onRequestExit]);

  const handleFinishedExit = useCallback(() => {
    playHaptic("selection");
    playSoundFx("tap");
    onExit();
  }, [onExit]);

  if (!currentQuestion || complete) {
    return (
      <View style={styles.screen}>
        <Animated.View entering={FadeIn.duration(420)} style={styles.completeWrap}>
          <LinearGradient colors={gradients.activeCard} style={styles.completeCard}>
            <RankBadge accuracy={accuracy} />
            <Text style={styles.completeKicker}>ROOM CLEARED</Text>
            <Text style={styles.completeTitle}>{room.title}</Text>
            <XPExplosion xp={earnedXp} />
            {result ? (
              <View style={styles.xpBreakdown}>
                <Text style={styles.xpBreakdownText}>
                  {result.xpBreakdown.baseXp} base XP x {result.xpBreakdown.multiplier.toFixed(2)}
                  {result.xpBreakdown.perfectBonus > 0 ? ` + ${result.xpBreakdown.perfectBonus} perfect bonus` : ""}
                </Text>
              </View>
            ) : null}
            <AccuracyStats
              accuracy={accuracy}
              correctCount={correctCount}
              dailyGoalXp={dailyGoalXp}
              dailyXp={dailyXp}
              streak={streak}
              totalQuestions={questions.length}
            />
            <View style={styles.achievementPulse}>
              <Ionicons color={colors.accent.emerald} name="ribbon" size={16} />
              <Text style={styles.achievementText}>{achievementCount} achievement badges online</Text>
            </View>
            <Pressable accessibilityRole="button" onPress={handleFinishedExit} style={styles.primaryCta}>
              <Text style={styles.primaryCtaText}>Return to Hallway</Text>
              <Ionicons color={colors.text.inverse} name="arrow-forward" size={18} />
            </Pressable>
          </LinearGradient>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {feedback !== "idle" ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.feedbackFlash,
            feedback === "correct" ? styles.correctFlash : styles.wrongFlash,
            feedbackFlashStyle
          ]}
        />
      ) : null}
      <ScrollView scrollEnabled={!sortingDragActive} showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Animated.View entering={FadeInDown.duration(360).springify()} style={styles.header}>
          <Pressable accessibilityRole="button" onPress={handleRequestExit} style={styles.iconButton}>
            <Ionicons color={colors.text.primary} name="close" size={21} />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={styles.kicker}>{room.title.toUpperCase()}</Text>
            <Text style={styles.title}>{currentQuestion.prompt}</Text>
          </View>
        </Animated.View>

        <QuestionProgressBar currentIndex={masteryProgress.current} total={masteryProgress.total} />
        {retryCount > 0 ? (
          <Animated.View entering={FadeInUp.duration(260).springify()} style={styles.retryStrip}>
            <Ionicons color={colors.accent.gold} name="refresh" size={16} />
            <Text style={styles.retryText}>{retryCount} missed challenge{retryCount === 1 ? "" : "s"} queued for mastery</Text>
          </Animated.View>
        ) : null}

        <Animated.View key={questionTransitionKey} entering={FadeInUp.duration(360).springify()} style={styles.questionPanel}>
          <QuestionRenderer
            disabled={feedback !== "idle"}
            isAnswered={feedback !== "idle"}
            question={currentQuestion}
            selectedOptionId={selectedAnswerId}
            onAnswer={handleAnswer}
            onSortingDragActiveChange={setSortingDragActive}
          />
        </Animated.View>

        {feedback !== "idle" && (
          <Animated.View entering={FadeInUp.duration(260).springify()} style={[styles.feedbackPanel, feedback === "correct" ? styles.correctPanel : styles.wrongPanel]}>
            <View style={styles.feedbackTop}>
              <Ionicons color={feedback === "correct" ? colors.accent.emerald : colors.accent.danger} name={feedback === "correct" ? "sparkles" : "refresh"} size={22} />
              <Text style={styles.feedbackTitle}>{feedback === "correct" ? "Challenge mastered" : "Queued for retry"}</Text>
            </View>
            {currentQuestion.explanation ? <Text style={styles.feedbackCopy}>{currentQuestion.explanation}</Text> : null}
            <Pressable accessibilityRole="button" onPress={handleContinue} style={styles.continueButton}>
              <Text style={styles.continueText}>
                {attempt.pendingQuestionIds.length <= 1 && attempt.retryQuestionIds.length === 0 ? "Finish Room" : "Continue"}
              </Text>
              <Ionicons color={colors.text.inverse} name="arrow-forward" size={18} />
            </Pressable>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1
  },
  feedbackFlash: {
    ...StyleSheet.absoluteFillObject
  },
  correctFlash: {
    backgroundColor: colors.accent.emerald
  },
  wrongFlash: {
    backgroundColor: colors.accent.danger
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: 56,
    paddingBottom: spacing["3xl"],
    gap: spacing.xl
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md
  },
  iconButton: {
    width: 46,
    height: 46,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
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
    marginTop: spacing.xs,
    color: colors.text.primary,
    fontSize: 27,
    lineHeight: 34,
    fontWeight: "900",
    letterSpacing: 0
  },
  questionPanel: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.07)",
    padding: spacing.lg,
    ...shadows.card
  },
  retryStrip: {
    minHeight: 42,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.34)",
    backgroundColor: "rgba(255,211,106,0.1)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md
  },
  retryText: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  feedbackPanel: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.md
  },
  correctPanel: {
    borderColor: "rgba(53,242,164,0.62)",
    backgroundColor: "rgba(53,242,164,0.12)"
  },
  wrongPanel: {
    borderColor: "rgba(255,93,125,0.62)",
    backgroundColor: "rgba(255,93,125,0.11)"
  },
  feedbackTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  feedbackTitle: {
    flex: 1,
    color: colors.text.primary,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  },
  feedbackCopy: {
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    letterSpacing: 0
  },
  continueButton: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.electric,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm
  },
  continueText: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  completeWrap: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg
  },
  completeCard: {
    minHeight: 640,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.bright,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.lg,
    ...shadows.glowPurple
  },
  completeKicker: {
    color: colors.accent.gold,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  completeTitle: {
    color: colors.text.primary,
    fontSize: typography.size.hero,
    lineHeight: typography.lineHeight.hero,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  xpBreakdown: {
    marginTop: -spacing.sm,
    marginBottom: spacing.sm,
    minHeight: 34,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md
  },
  xpBreakdownText: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  primaryCta: {
    height: 56,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.electric,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm
  },
  primaryCtaText: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  achievementPulse: {
    minHeight: 34,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(53,242,164,0.36)",
    backgroundColor: "rgba(53,242,164,0.1)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs
  },
  achievementText: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  }
});
