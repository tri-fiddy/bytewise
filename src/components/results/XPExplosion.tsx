import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeIn, FadeInUp, ZoomIn } from "react-native-reanimated";

import { colors, radius, spacing, typography } from "@/theme";

type Props = {
  xp: number;
};

const particles = [
  { left: "8%", top: 16, delay: 80, color: colors.accent.emerald },
  { left: "24%", top: -10, delay: 140, color: colors.accent.electric },
  { left: "68%", top: -4, delay: 220, color: colors.accent.gold },
  { left: "84%", top: 24, delay: 300, color: colors.accent.purple }
] as const;

export function XPExplosion({ xp }: Props) {
  return (
    <View style={styles.wrap}>
      {particles.map((particle) => (
        <Animated.View
          entering={FadeInUp.delay(particle.delay).duration(620).springify()}
          key={`${particle.left}-${particle.top}`}
          style={[styles.particle, { backgroundColor: particle.color, left: particle.left, top: particle.top }]}
        />
      ))}
      <Animated.View entering={ZoomIn.duration(360).springify()} style={styles.pill}>
        <Ionicons color={colors.text.inverse} name="flash" size={20} />
        <Text style={styles.xpText}>+{xp}</Text>
        <Text style={styles.label}>XP</Text>
      </Animated.View>
      <Animated.Text entering={FadeIn.delay(180).duration(360)} style={styles.caption}>
        Energy banked to your tower profile
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: spacing.sm
  },
  particle: {
    position: "absolute",
    width: 9,
    height: 9,
    borderRadius: radius.pill,
    opacity: 0.92
  },
  pill: {
    minWidth: 138,
    height: 52,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.electric,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5
  },
  xpText: {
    color: colors.text.inverse,
    fontSize: 24,
    lineHeight: 29,
    fontWeight: "900",
    letterSpacing: 0
  },
  label: {
    color: colors.text.inverse,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  caption: {
    marginTop: spacing.sm,
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0
  }
});
