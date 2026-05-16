import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, Vibration, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn, FadeInDown, FadeInUp } from "react-native-reanimated";

import { QuestionProgressBar } from "@/features/questions/QuestionProgressBar";
import { QuestionRenderer } from "@/features/questions/QuestionRenderer";
import { useProgressStore } from "@/state/progressStore";
import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import { Question } from "@/types/question";
import { Room } from "@/types/room";

type FeedbackState = "idle" | "correct" | "wrong";

type Props = {
  questions: Question[];
  room: Room;
  onExit: () => void;
};

export function QuestionEngine({ questions, room, onExit }: Props) {
  const awardRoomCompletion = useProgressStore((state) => state.awardRoomCompletion);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>("idle");
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | undefined>();
  const [earnedXp, setEarnedXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [complete, setComplete] = useState(false);

  const currentQuestion = questions[currentIndex];
  const accuracy = questions.length === 0 ? 0 : Math.round((correctCount / questions.length) * 100);

  const handleAnswer = (isCorrect: boolean, answerId?: string) => {
    if (feedback !== "idle" || complete) {
      return;
    }

    setSelectedAnswerId(answerId);
    setFeedback(isCorrect ? "correct" : "wrong");
    Vibration.vibrate(isCorrect ? 35 : [0, 35, 30, 35]);

    if (isCorrect && currentQuestion) {
      setEarnedXp((value) => value + currentQuestion.xpReward);
      setCorrectCount((value) => value + 1);
    }
  };

  const handleContinue = () => {
    if (currentIndex >= questions.length - 1) {
      awardRoomCompletion(earnedXp);
      setComplete(true);
      return;
    }

    setCurrentIndex((value) => value + 1);
    setFeedback("idle");
    setSelectedAnswerId(undefined);
  };

  if (!currentQuestion || complete) {
    return (
      <View style={styles.screen}>
        <Animated.View entering={FadeIn.duration(420)} style={styles.completeWrap}>
          <LinearGradient colors={gradients.activeCard} style={styles.completeCard}>
            <View style={styles.completeIcon}>
              <Ionicons color={colors.accent.gold} name="trophy" size={54} />
            </View>
            <Text style={styles.completeKicker}>ROOM CLEARED</Text>
            <Text style={styles.completeTitle}>{room.title}</Text>
            <View style={styles.resultGrid}>
              <View style={styles.resultItem}>
                <Text style={styles.resultValue}>{earnedXp}</Text>
                <Text style={styles.resultLabel}>XP</Text>
              </View>
              <View style={styles.resultItem}>
                <Text style={styles.resultValue}>{accuracy}%</Text>
                <Text style={styles.resultLabel}>Accuracy</Text>
              </View>
              <View style={styles.resultItem}>
                <Text style={styles.resultValue}>{correctCount}/{questions.length}</Text>
                <Text style={styles.resultLabel}>Clean Hits</Text>
              </View>
            </View>
            <Pressable accessibilityRole="button" onPress={onExit} style={styles.primaryCta}>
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
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Animated.View entering={FadeInDown.duration(360).springify()} style={styles.header}>
          <Pressable accessibilityRole="button" onPress={onExit} style={styles.iconButton}>
            <Ionicons color={colors.text.primary} name="close" size={21} />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={styles.kicker}>{room.title.toUpperCase()}</Text>
            <Text style={styles.title}>{currentQuestion.prompt}</Text>
          </View>
        </Animated.View>

        <QuestionProgressBar currentIndex={currentIndex} total={questions.length} />

        <Animated.View key={currentQuestion.id} entering={FadeInUp.duration(360).springify()} style={styles.questionPanel}>
          <QuestionRenderer
            disabled={feedback !== "idle"}
            isAnswered={feedback !== "idle"}
            question={currentQuestion}
            selectedOptionId={selectedAnswerId}
            onAnswer={handleAnswer}
          />
        </Animated.View>

        {feedback !== "idle" && (
          <Animated.View entering={FadeInUp.duration(260).springify()} style={[styles.feedbackPanel, feedback === "correct" ? styles.correctPanel : styles.wrongPanel]}>
            <View style={styles.feedbackTop}>
              <Ionicons color={feedback === "correct" ? colors.accent.emerald : colors.accent.danger} name={feedback === "correct" ? "sparkles" : "refresh"} size={22} />
              <Text style={styles.feedbackTitle}>{feedback === "correct" ? `+${currentQuestion.xpReward} XP synced` : "Signal mismatch"}</Text>
            </View>
            {currentQuestion.explanation ? <Text style={styles.feedbackCopy}>{currentQuestion.explanation}</Text> : null}
            <Pressable accessibilityRole="button" onPress={handleContinue} style={styles.continueButton}>
              <Text style={styles.continueText}>{currentIndex >= questions.length - 1 ? "Finish Room" : "Continue"}</Text>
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
    minHeight: 512,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.bright,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    ...shadows.glowPurple
  },
  completeIcon: {
    width: 112,
    height: 112,
    borderRadius: 34,
    borderWidth: 1,
    borderColor: colors.border.bright,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center"
  },
  completeKicker: {
    marginTop: spacing.xl,
    color: colors.accent.gold,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  completeTitle: {
    marginTop: spacing.sm,
    color: colors.text.primary,
    fontSize: typography.size.hero,
    lineHeight: typography.lineHeight.hero,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  resultGrid: {
    width: "100%",
    marginTop: spacing.xl,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm
  },
  resultItem: {
    flex: 1,
    minHeight: 88,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.075)",
    alignItems: "center",
    justifyContent: "center"
  },
  resultValue: {
    color: colors.text.primary,
    fontSize: 21,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  resultLabel: {
    marginTop: 3,
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0
  },
  primaryCta: {
    marginTop: spacing["2xl"],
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
  }
});
