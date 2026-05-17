import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import type { LiveEventProgress } from "@/types/liveOps";

type Props = {
  event: LiveEventProgress;
};

const accentColor = {
  electric: colors.accent.electric,
  purple: colors.accent.purple,
  emerald: colors.accent.emerald,
  gold: colors.accent.gold
} as const;

export function LiveEventBanner({ event }: Props) {
  const percent = Math.round(event.progress * 100);
  const accent = accentColor[event.accent];

  return (
    <Animated.View entering={FadeInUp.duration(420).springify()} style={styles.shell}>
      <LinearGradient colors={gradients.activeCard} style={styles.card}>
        <View style={styles.headerRow}>
          <View style={[styles.iconWrap, { borderColor: accent }]}>
            <Ionicons color={accent} name="radio" size={24} />
          </View>
          <View style={styles.timerPill}>
            <Ionicons color={colors.accent.gold} name="time" size={14} />
            <Text style={styles.timerText}>{event.endsIn}</Text>
          </View>
        </View>

        <View>
          <Text style={[styles.kicker, { color: accent }]}>{event.bonusLabel}</Text>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.subtitle}>{event.subtitle}</Text>
        </View>

        <View style={styles.progressBlock}>
          <View style={styles.progressLabelRow}>
            <Text style={styles.progressLabel}>{event.currentXp} / {event.targetXp} XP</Text>
            <Text style={styles.progressLabel}>{percent}%</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${percent}%`, backgroundColor: accent }]} />
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderRadius: radius.xl,
    ...shadows.glowPurple
  },
  card: {
    minHeight: 214,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: "rgba(155,92,255,0.34)",
    padding: spacing.lg,
    justifyContent: "space-between",
    overflow: "hidden"
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    borderWidth: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center"
  },
  timerPill: {
    height: 32,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,211,106,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.32)",
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  timerText: {
    color: colors.text.primary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  kicker: {
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    marginTop: spacing.xs,
    color: colors.text.primary,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "900",
    letterSpacing: 0
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    letterSpacing: 0
  },
  progressBlock: {
    gap: spacing.sm
  },
  progressLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md
  },
  progressLabel: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  track: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.12)",
    overflow: "hidden"
  },
  fill: {
    height: "100%",
    borderRadius: radius.pill
  }
});
