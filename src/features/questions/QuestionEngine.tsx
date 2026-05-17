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
  completionMode?: "lesson" | "practice";
  completeKicker?: string;
  completeMessage?: string;
  exitLabel?: string;
  onComplete?: () => void;
  onExit: () => void;
  onRequestExit?: () => void;
};

export function QuestionEngine({
  questions,
  room,
  completionMode = "lesson",
  completeKicker,
  completeMessage,
  exitLabel,
  onComplete,
  onExit,
  onRequestExit
}: Props) {
  const completeRoom = useProgressStore((state) => state.completeRoom);
  const recordMissedQuestions = usePracticeStore((state) => state.recordMissedQuestions);
  const streak = useProgressStore((state) => state.streak);
  const lastStreakDidAdvance = useProgressStore((state) => state.lastStreakDidAdvance);
  const streakHydrationStatus = useProgressStore((state) => state.streakHydrationStatus);
  const [attempt, setAttempt] = useState(() => createLessonAttempt(room, questions));
  const [feedback, setFeedback] = useState<FeedbackState>("idle");
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | undefined>();
  const [result, setResult] = useState<LessonResult | null>(null);
  const [complete, setComplete] = useState(false);
  const [savingCompletion, setSavingCompletion] = useState(false);
  const [sortingDragActive, setSortingDragActive] = useState(false);
  const feedbackFlash = useSharedValue(0);

  const currentQuestion = getCurrentAttemptQuestion(attempt);
  const masteryProgress = getMasteryProgress(attempt);
  const accuracy = result?.accuracy ?? (questions.length === 0 ? 0 : Math.round((attempt.firstAttemptCorrectQuestionIds.length / questions.length) * 100));
  const correctCount = result?.correctCount ?? masteryProgress.current;
  const retryCount = useMemo(() => new Set([
    ...attempt.retryQuestionIds,
    ...attempt.pendingQuestionIds.filter((questionId) => attempt.missedQuestionIds.includes(questionId))
  ]).size, [attempt.missedQuestionIds, attempt.pendingQuestionIds, attempt.retryQuestionIds]);
  const visibleAnswerStep = feedback === "idle" ? attempt.totalAnswers : Math.max(0, attempt.totalAnswers - 1);
  const questionTransitionKey = `${currentQuestion?.id ?? "complete"}:${visibleAnswerStep}:${attempt.pendingQuestionIds.length}`;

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

  const streakCompletionText = streakHydrationStatus === "error"
    ? "Streak sync pending"
    : lastStreakDidAdvance
      ? "Streak extended"
      : "Already protected today";
  const completionIsPractice = completionMode === "practice";

  const handleAnswer = useCallback((isCorrect: boolean, answerId?: string) => {
    if (feedback !== "idle" || complete || savingCompletion) {
      return;
    }

    setSelectedAnswerId(answerId);
    setFeedback(isCorrect ? "correct" : "wrong");
    playHaptic(isCorrect ? "success" : "error");
    playSoundFx(isCorrect ? "correct" : "wrong");

    setAttempt((currentAttempt) => answerCurrentQuestion(currentAttempt, isCorrect));
  }, [complete, feedback, savingCompletion]);

  const handleContinue = useCallback(async () => {
    if (savingCompletion) {
      return;
    }

    playHaptic("selection");
    playSoundFx("tap");

    const nextAttempt = advanceLessonAttempt(attempt);

    if (isLessonAttemptComplete(nextAttempt)) {
      const lessonResult = getLessonResult(nextAttempt, room);
      setSavingCompletion(true);
      setAttempt(nextAttempt);

      if (completionIsPractice) {
        setResult(lessonResult);
        setComplete(true);
        setSavingCompletion(false);
        onComplete?.();
        playHaptic("success");
        playSoundFx("complete");
        return;
      }

      recordMissedQuestions(lessonResult.missedQuestions);

      try {
        await completeRoom(lessonResult);
      } finally {
        setResult(lessonResult);
        setComplete(true);
        setSavingCompletion(false);
        onComplete?.();
        playHaptic("success");
        playSoundFx("complete");
      }

      return;
    }

    setAttempt(nextAttempt);
    setFeedback("idle");
    setSelectedAnswerId(undefined);
  }, [attempt, completeRoom, completionIsPractice, onComplete, recordMissedQuestions, room, savingCompletion]);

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
            <Text style={styles.completeKicker}>{completeKicker ?? "ROOM CLEARED"}</Text>
            <Text style={styles.completeTitle}>{room.title}</Text>
            <View style={styles.streakCelebration}>
              <Ionicons color={colors.accent.gold} name={completionIsPractice ? "checkmark-circle" : "flame"} size={28} />
              <Text style={styles.streakCelebrationText}>{completeMessage ?? streakCompletionText}</Text>
            </View>
            <AccuracyStats
              accuracy={accuracy}
              correctCount={correctCount}
              streak={streak}
              statusLabel={completionIsPractice ? "Bank" : undefined}
              statusValue={completionIsPractice ? "Cleared" : undefined}
              totalQuestions={questions.length}
            />
            <Pressable accessibilityRole="button" onPress={handleFinishedExit} style={styles.primaryCta}>
              <Text style={styles.primaryCtaText}>{exitLabel ?? "Return to Hallway"}</Text>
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
                {savingCompletion ? "Saving" : attempt.pendingQuestionIds.length <= 1 && attempt.retryQuestionIds.length === 0 ? "Finish Room" : "Continue"}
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
  streakCelebration: {
    marginTop: -spacing.sm,
    marginBottom: spacing.sm,
    minHeight: 58,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.38)",
    backgroundColor: "rgba(255,211,106,0.11)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg
  },
  streakCelebrationText: {
    color: colors.text.primary,
    fontSize: typography.size.body,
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
});
