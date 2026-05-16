import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, spacing, typography } from "@/theme";

type Props = {
  challengeCount: number;
  estimatedDuration: string;
  xpReward: number;
};

export function LessonRewards({ challengeCount, estimatedDuration, xpReward }: Props) {
  const rewards = [
    { icon: "flash" as const, label: "XP", value: `${xpReward}` },
    { icon: "help-buoy" as const, label: "Challenges", value: `${challengeCount}` },
    { icon: "time" as const, label: "Time", value: estimatedDuration }
  ];

  return (
    <Animated.View entering={FadeInUp.delay(190).duration(420).springify()} style={styles.panel}>
      {rewards.map((reward) => (
        <View key={reward.label} style={styles.item}>
          <Ionicons color={reward.label === "XP" ? colors.accent.gold : colors.accent.electric} name={reward.icon} size={19} />
          <Text style={styles.value}>{reward.value}</Text>
          <Text style={styles.label}>{reward.label}</Text>
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: 104,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.075)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: spacing.md
  },
  item: {
    minWidth: 86,
    alignItems: "center",
    gap: 3
  },
  value: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  label: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0
  }
});
