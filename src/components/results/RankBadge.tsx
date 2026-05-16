import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  accuracy: number;
};

function getRank(accuracy: number) {
  if (accuracy >= 100) {
    return { label: "S-Rank", icon: "diamond" as const, caption: "Flawless room clear" };
  }

  if (accuracy >= 80) {
    return { label: "A-Rank", icon: "trophy" as const, caption: "Clean execution" };
  }

  if (accuracy >= 60) {
    return { label: "B-Rank", icon: "ribbon" as const, caption: "Solid climb" };
  }

  return { label: "C-Rank", icon: "sparkles" as const, caption: "Room synced" };
}

export function RankBadge({ accuracy }: Props) {
  const rank = getRank(accuracy);

  return (
    <Animated.View entering={ZoomIn.duration(460).springify()} style={styles.shell}>
      <LinearGradient colors={gradients.gold} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.badge}>
        <Ionicons color={colors.text.inverse} name={rank.icon} size={42} />
      </LinearGradient>
      <Animated.View entering={FadeInDown.delay(120).duration(360)} style={styles.copy}>
        <Text style={styles.label}>{rank.label}</Text>
        <Text style={styles.caption}>{rank.caption}</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shell: {
    alignItems: "center"
  },
  badge: {
    width: 118,
    height: 118,
    borderRadius: 36,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.36)",
    alignItems: "center",
    justifyContent: "center",
    ...shadows.glowGold
  },
  copy: {
    marginTop: spacing.md,
    alignItems: "center"
  },
  label: {
    color: colors.text.primary,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "900",
    letterSpacing: 0
  },
  caption: {
    marginTop: 2,
    color: colors.text.secondary,
    fontSize: typography.size.label,
    fontWeight: "800",
    letterSpacing: 0
  }
});
