import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors, radius, spacing, typography } from "@/theme";
import { Room } from "@/types/room";

type Props = {
  difficulty: Room["difficulty"];
};

const difficultyColors: Record<Room["difficulty"], string> = {
  Primer: colors.accent.emerald,
  Core: colors.accent.electric,
  Stretch: colors.accent.purple,
  Boss: colors.accent.gold
};

export function DifficultyBadge({ difficulty }: Props) {
  const tint = difficultyColors[difficulty];

  return (
    <View style={[styles.badge, { borderColor: tint }]}>
      <Ionicons color={tint} name={difficulty === "Boss" ? "diamond" : "cellular"} size={15} />
      <Text style={[styles.text, { color: tint }]}>{difficulty}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    height: 34,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs
  },
  text: {
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  }
});
