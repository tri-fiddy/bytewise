import { useCallback, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useShallow } from "zustand/react/shallow";

import { DailyChallengeCard } from "@/components/training/DailyChallengeCard";
import { MistakePracticeCard } from "@/components/training/MistakePracticeCard";
import { AmbientBackground } from "@/components/home/AmbientBackground";
import { getQuestionsForRoom } from "@/features/questions/questions.mock";
import { QuestionEngine } from "@/features/questions/QuestionEngine";
import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { usePracticeStore } from "@/state/practiceStore";
import { useProgressStore } from "@/state/progressStore";
import { colors, radius, spacing, typography } from "@/theme";
import type { Question } from "@/types/question";
import type { Room } from "@/types/room";

const MAX_MISTAKE_PRACTICE_QUESTIONS = 10;

type PracticeSession = {
  id: string;
  questions: Question[];
  recordIds: string[];
  room: Room;
};

export function TrainingScreen() {
  const [practiceSession, setPracticeSession] = useState<PracticeSession | null>(null);
  const { lastLearningDate, streak } = useProgressStore(
    useShallow((state) => ({
      lastLearningDate: state.lastLearningDate,
      streak: state.streak
    }))
  );
  const missedQuestionMap = usePracticeStore((state) => state.missedQuestions);
  const clearMissedQuestions = usePracticeStore((state) => state.clearMissedQuestions);
  const sortedMisses = useMemo(
    () => Object.values(missedQuestionMap).sort((first, second) => second.lastMissedAt.localeCompare(first.lastMissedAt)),
    [missedQuestionMap]
  );
  const practiceCandidates = useMemo(() => sortedMisses
    .map((missedQuestion) => ({
      record: missedQuestion,
      question: getQuestionsForRoom(missedQuestion.roomId).find((question) => question.id === missedQuestion.questionId)
    }))
    .filter((candidate): candidate is { record: typeof sortedMisses[number]; question: Question } => Boolean(candidate.question))
    .slice(0, MAX_MISTAKE_PRACTICE_QUESTIONS), [sortedMisses]);
  const topMiss = sortedMisses[0];
  const startMistakePractice = useCallback(() => {
    if (practiceCandidates.length === 0) {
      playHaptic("warning");
      playSoundFx("wrong");
      return;
    }

    playHaptic("softImpact");
    playSoundFx("tap");
    setPracticeSession({
      id: `mistake-bank:${Date.now()}`,
      questions: practiceCandidates.map((candidate) => candidate.question),
      recordIds: practiceCandidates.map((candidate) => candidate.record.id),
      room: {
        id: "mistake-bank",
        floorId: "training",
        roomNumber: 1,
        title: "Mistake Bank",
        subtitle: "Replay recent misses.",
        objective: "Clear stored mistakes through mastery practice.",
        objectives: [
          "Clear stored mistakes through mastery practice.",
          "Review the explanations that previously exposed a misconception."
        ],
        topicTags: ["practice", "mistakes"],
        status: "active",
        progress: 0,
        estimatedDuration: "4 min",
        challengeCount: practiceCandidates.length,
        difficulty: "Core",
        accent: "gold"
      }
    });
  }, [practiceCandidates]);

  const handlePracticeComplete = useCallback(() => {
    if (!practiceSession) {
      return;
    }

    clearMissedQuestions(practiceSession.recordIds);
  }, [clearMissedQuestions, practiceSession]);

  const exitPractice = useCallback(() => {
    setPracticeSession(null);
  }, []);

  if (practiceSession) {
    return (
      <View style={styles.screen}>
        <AmbientBackground />
        <QuestionEngine
          key={practiceSession.id}
          completionMode="practice"
          completeKicker="MISTAKE BANK CLEARED"
          completeMessage={`${practiceSession.recordIds.length} mistake${practiceSession.recordIds.length === 1 ? "" : "s"} cleared from the bank`}
          exitLabel="Return to Training"
          questions={practiceSession.questions}
          room={practiceSession.room}
          onComplete={handlePracticeComplete}
          onExit={exitPractice}
          onRequestExit={exitPractice}
        />
      </View>
    );
  }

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

          <View style={styles.trainingGrid}>
            <View style={styles.gridColumn}>
              <MistakePracticeCard
                missedCount={sortedMisses.length}
                sessionCount={practiceCandidates.length}
                topPrompt={topMiss?.prompt}
                onPress={startMistakePractice}
              />
              <DailyChallengeCard lastLearningDate={lastLearningDate} streak={streak} />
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
  gridColumn: {
    width: "100%",
    flex: 1,
    gap: spacing.lg
  }
});
