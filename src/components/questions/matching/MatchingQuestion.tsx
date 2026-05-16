import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

import { MatchNode } from "@/components/questions/matching/MatchNode";
import { colors, spacing, typography } from "@/theme";
import { MatchingQuestion as MatchingQuestionType } from "@/types/question";

type Props = {
  question: MatchingQuestionType;
  disabled?: boolean;
  isAnswered?: boolean;
  onAnswer: (isCorrect: boolean) => void;
};

function seededScore(value: string, salt: string) {
  return `${value}:${salt}`.split("").reduce((score, char, index) => score + char.charCodeAt(0) * (index + 17), 0) % 97;
}

function seededShuffle(pairs: MatchingQuestionType["pairs"], salt: string) {
  return [...pairs].sort((first, second) => seededScore(first.id, salt) - seededScore(second.id, salt));
}

export function MatchingQuestion({ question, disabled, isAnswered, onAnswer }: Props) {
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [correctPairIds, setCorrectPairIds] = useState<string[]>([]);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [lastWrongPair, setLastWrongPair] = useState<{ leftId: string; rightId: string } | null>(null);
  const leftPairs = useMemo(() => seededShuffle(question.pairs, `${question.id}:left`), [question.id, question.pairs]);
  const rightPairs = useMemo(() => seededShuffle(question.pairs, `${question.id}:right`).reverse(), [question.id, question.pairs]);

  const validatePair = (leftId: string, rightId: string) => {
    if (disabled || isAnswered || correctPairIds.includes(leftId)) {
      return;
    }

    setSelectedLeftId(null);
    setSelectedRightId(null);

    if (leftId === rightId) {
      setLastWrongPair(null);
      setCorrectPairIds((current) => {
        const next = [...current, leftId];
        if (next.length === question.pairs.length) {
          onAnswer(true);
        }
        return next;
      });
      return;
    }

    const nextWrongAttempts = wrongAttempts + 1;
    setWrongAttempts(nextWrongAttempts);
    setLastWrongPair({ leftId, rightId });

    if (nextWrongAttempts >= 2) {
      onAnswer(false);
    }
  };

  const handleSelectLeft = (leftId: string) => {
    if (disabled || isAnswered || correctPairIds.includes(leftId)) {
      return;
    }

    setLastWrongPair(null);
    if (selectedRightId) {
      validatePair(leftId, selectedRightId);
      return;
    }

    setSelectedLeftId((current) => current === leftId ? null : leftId);
  };

  const handleSelectRight = (rightId: string) => {
    if (disabled || isAnswered || correctPairIds.includes(rightId)) {
      return;
    }

    setLastWrongPair(null);
    if (selectedLeftId) {
      validatePair(selectedLeftId, rightId);
      return;
    }

    setSelectedRightId((current) => current === rightId ? null : rightId);
  };

  return (
    <View style={styles.stack}>
      <View style={styles.statusStrip}>
        <Text style={styles.statusText}>
          {wrongAttempts === 0 ? "Tap one tile from each column." : "One miss logged. Next wrong pair fails the question."}
        </Text>
      </View>

      <View style={styles.columns}>
        <View style={styles.column}>
          <Text style={styles.columnLabel}>Left</Text>
          {leftPairs.map((pair, index) => {
            const isCorrect = correctPairIds.includes(pair.id);
            const isWrong = lastWrongPair?.leftId === pair.id;
            const state = isAnswered && !isCorrect ? "disabled" : isCorrect ? "correct" : isWrong ? "wrong" : selectedLeftId === pair.id ? "active" : "idle";

            return (
              <Animated.View key={pair.id} entering={FadeInUp.delay(index * 55).duration(300).springify()}>
                <MatchNode label={pair.prompt} state={state} onPress={isCorrect ? undefined : () => handleSelectLeft(pair.id)} />
              </Animated.View>
            );
          })}
        </View>

        <View style={styles.column}>
          <Text style={styles.columnLabel}>Right</Text>
          {rightPairs.map((pair, index) => {
            const isCorrect = correctPairIds.includes(pair.id);
            const isWrong = lastWrongPair?.rightId === pair.id;
            const state = isAnswered && !isCorrect ? "disabled" : isCorrect ? "correct" : isWrong ? "wrong" : selectedRightId === pair.id ? "active" : "idle";

            return (
              <Animated.View key={pair.id} entering={FadeInUp.delay(index * 55 + 40).duration(300).springify()}>
                <MatchNode label={pair.match} state={state} onPress={isCorrect ? undefined : () => handleSelectRight(pair.id)} />
              </Animated.View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.lg
  },
  statusStrip: {
    minHeight: 40,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.065)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md
  },
  statusText: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  columns: {
    flexDirection: "row",
    gap: spacing.md
  },
  column: {
    flex: 1,
    gap: spacing.sm
  },
  columnLabel: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "900",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 0
  }
});
