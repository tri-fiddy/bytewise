import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  achievements: number;
  completedRooms: number;
  totalXp: number;
};

export function XPStatsPanel({ achievements, completedRooms, totalXp }: Props) {
  return (
    <Animated.View entering={FadeInUp.delay(80).duration(420).springify()} style={styles.grid}>
      <View style={styles.stat}>
        <Ionicons color={colors.accent.electric} name="flash" size={22} />
        <Text style={styles.value}>{totalXp.toLocaleString()}</Text>
        <Text style={styles.label}>XP</Text>
      </View>
      <View style={styles.stat}>
        <Ionicons color={colors.accent.emerald} name="cube" size={22} />
        <Text style={styles.value}>{completedRooms}</Text>
        <Text style={styles.label}>ROOMS</Text>
      </View>
      <View style={styles.stat}>
        <Ionicons color={colors.accent.purple} name="ribbon" size={22} />
        <Text style={styles.value}>{achievements}</Text>
        <Text style={styles.label}>BADGES</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    gap: spacing.sm
  },
  stat: {
    flex: 1,
    minHeight: 128,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(12,21,40,0.86)",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    ...shadows.card
  },
  value: {
    color: colors.text.primary,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  },
  label: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  }
});
