import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  streak: number;
  lastLearningDate?: string;
};

export function StreakPanel({ streak, lastLearningDate }: Props) {
  return (
    <Animated.View entering={FadeInUp.duration(420).springify()} style={styles.shell}>
      <LinearGradient colors={gradients.gold} style={styles.card}>
        <Ionicons color={colors.text.inverse} name="flame" size={32} />
        <View style={styles.copy}>
          <Text style={styles.value}>{streak}</Text>
          <Text style={styles.label}>DAY STREAK</Text>
          <Text style={styles.date}>{lastLearningDate ?? "No activity yet"}</Text>
        </View>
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
    minHeight: 190,
    borderRadius: radius.xl,
    padding: spacing.xl,
    justifyContent: "space-between"
  },
  copy: {
    gap: spacing.xs
  },
  value: {
    color: colors.text.inverse,
    fontSize: 54,
    lineHeight: 60,
    fontWeight: "900",
    letterSpacing: 0
  },
  label: {
    color: colors.text.inverse,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  date: {
    color: "rgba(6,17,31,0.72)",
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  }
});
