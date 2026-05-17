import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, spacing, typography } from "@/theme";
import { Floor } from "@/types/floor";

type Props = {
  floor: Floor;
};

export function ProgressStats({ floor }: Props) {
  const stats = [
    { label: "Progress", value: `${Math.round(floor.progress * 100)}%`, icon: "analytics" as const, color: colors.accent.electric },
    { label: "Rooms", value: `${floor.lessonCount}`, icon: "albums" as const, color: colors.accent.gold },
    { label: "Time", value: floor.estimatedDuration, icon: "time" as const, color: colors.accent.purple }
  ];

  return (
    <View style={styles.row}>
      {stats.map((stat, index) => (
        <Animated.View
          entering={FadeInUp.delay(420 + index * 90).duration(420).springify()}
          key={stat.label}
          style={styles.card}
        >
          <Ionicons color={stat.color} name={stat.icon} size={20} />
          <Text style={styles.value}>{stat.value}</Text>
          <Text style={styles.label}>{stat.label}</Text>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
    flexDirection: "row",
    gap: spacing.sm
  },
  card: {
    flex: 1,
    minHeight: 104,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.075)",
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.md
  },
  value: {
    marginTop: spacing.sm,
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  label: {
    marginTop: 2,
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0
  }
});
