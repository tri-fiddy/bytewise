import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  FadeInUp,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import { Floor } from "@/types/floor";

type Props = {
  floor: Floor;
  onBack: () => void;
};

const accentMap = {
  blue: colors.accent.electric,
  purple: colors.accent.purple,
  emerald: colors.accent.emerald,
  gold: colors.accent.gold
};

export function FloorHero({ floor, onBack }: Props) {
  const door = useSharedValue(0);
  const hover = useSharedValue(0);
  const accent = accentMap[floor.accent];

  useEffect(() => {
    door.value = withDelay(180, withSpring(1, { damping: 18, stiffness: 72 }));
    hover.value = withDelay(
      650,
      withSequence(
        withTiming(1, { duration: 1600 }),
        withTiming(0, { duration: 1600 })
      )
    );
  }, [door, hover]);

  const leftDoorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(door.value, [0, 1], [0, -86]) }]
  }));

  const rightDoorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(door.value, [0, 1], [0, 86]) }]
  }));

  const artifactStyle = useAnimatedStyle(() => ({
    opacity: interpolate(door.value, [0, 0.48, 1], [0, 0.35, 1]),
    transform: [
      { translateY: interpolate(hover.value, [0, 1], [4, -8]) },
      { scale: interpolate(door.value, [0, 1], [0.82, 1]) }
    ]
  }));

  return (
    <View style={styles.wrap}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}>
        <Ionicons color={colors.text.primary} name="chevron-back" size={22} />
      </Pressable>

      <Animated.View entering={FadeInUp.duration(520).springify()} style={styles.heroFrame}>
        <LinearGradient colors={gradients.activeCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <View style={[styles.portalGlow, { backgroundColor: accent }]} />
          <Animated.View style={[styles.door, styles.leftDoor, leftDoorStyle]} />
          <Animated.View style={[styles.door, styles.rightDoor, rightDoorStyle]} />

          <Animated.View style={[styles.artifact, { borderColor: accent }, artifactStyle]}>
            <View style={[styles.artifactBeam, { backgroundColor: accent }]} />
            <Ionicons color={accent} name="business" size={54} />
          </Animated.View>

          <View style={styles.heroCopy}>
            <Text style={[styles.kicker, { color: accent }]}>FLOOR {floor.floorNumber}</Text>
            <Text style={styles.title}>{floor.title}</Text>
            <Text style={styles.subtitle}>{floor.summary}</Text>
          </View>
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md
  },
  backButton: {
    width: 46,
    height: 46,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center"
  },
  heroFrame: {
    marginTop: spacing.md,
    borderRadius: radius.xl,
    ...shadows.glowPurple
  },
  hero: {
    minHeight: 348,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.bright,
    overflow: "hidden",
    padding: spacing.xl,
    justifyContent: "space-between"
  },
  portalGlow: {
    position: "absolute",
    top: 54,
    alignSelf: "center",
    width: 142,
    height: 142,
    borderRadius: 72,
    opacity: 0.18
  },
  door: {
    position: "absolute",
    top: 30,
    width: "50%",
    height: 192,
    borderColor: "rgba(255,255,255,0.14)",
    backgroundColor: "rgba(5,8,22,0.72)"
  },
  leftDoor: {
    left: 0,
    borderRightWidth: 1
  },
  rightDoor: {
    right: 0,
    borderLeftWidth: 1
  },
  artifact: {
    alignSelf: "center",
    width: 136,
    height: 136,
    borderRadius: 38,
    borderWidth: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden"
  },
  artifactBeam: {
    position: "absolute",
    width: 42,
    height: 220,
    opacity: 0.18,
    transform: [{ rotate: "30deg" }]
  },
  heroCopy: {
    marginTop: spacing.xl
  },
  kicker: {
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    marginTop: spacing.sm,
    color: colors.text.primary,
    fontSize: typography.size.hero,
    lineHeight: typography.lineHeight.hero,
    fontWeight: "900",
    letterSpacing: 0
  },
  subtitle: {
    marginTop: spacing.md,
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "600",
    letterSpacing: 0
  }
});
