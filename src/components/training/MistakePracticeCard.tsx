import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  missedCount: number;
  sessionCount: number;
  topPrompt?: string;
  onPress: () => void;
};

export function MistakePracticeCard({ missedCount, sessionCount, topPrompt, onPress }: Props) {
  const empty = sessionCount === 0;

  return (
    <Animated.View entering={FadeInUp.duration(420).springify()} style={styles.shell}>
      <LinearGradient colors={gradients.activeCard} style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.iconWrap}>
            <Ionicons color={colors.accent.gold} name="repeat" size={24} />
          </View>
          <View style={styles.countPill}>
            <Text style={styles.countText}>{missedCount}</Text>
          </View>
        </View>
        <Text style={styles.kicker}>MISTAKE BANK</Text>
        <Text style={styles.title}>{empty ? "Clean slate" : "Retry missed challenges"}</Text>
        <Text style={styles.prompt} numberOfLines={2}>
          {topPrompt ?? "All recent rooms are clean."}
        </Text>
        <Pressable accessibilityRole="button" disabled={empty} onPress={onPress} style={[styles.button, empty && styles.buttonDisabled]}>
          <Text style={[styles.buttonText, empty && styles.buttonTextDisabled]}>{empty ? "No misses" : `Practice ${sessionCount}`}</Text>
          <Ionicons color={empty ? colors.text.muted : colors.text.inverse} name="arrow-forward" size={18} />
        </Pressable>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderRadius: radius.xl,
    ...shadows.glowGold
  },
  card: {
    minHeight: 220,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.35)",
    padding: spacing.lg,
    gap: spacing.md
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center"
  },
  countPill: {
    minWidth: 50,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,211,106,0.16)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md
  },
  countText: {
    color: colors.accent.gold,
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  },
  kicker: {
    color: colors.accent.gold,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    color: colors.text.primary,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "900",
    letterSpacing: 0
  },
  prompt: {
    minHeight: 44,
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    letterSpacing: 0
  },
  button: {
    marginTop: "auto",
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.gold,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm
  },
  buttonDisabled: {
    backgroundColor: "rgba(255,255,255,0.08)"
  },
  buttonText: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  buttonTextDisabled: {
    color: colors.text.muted
  }
});
