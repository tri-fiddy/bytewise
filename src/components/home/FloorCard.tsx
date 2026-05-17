import { memo, useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  cancelAnimation,
  Extrapolation,
  FadeInUp,
  SharedValue,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";

import { FloorProgressIndicator } from "@/components/home/FloorProgressIndicator";
import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import { Floor } from "@/types/floor";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = {
  floor: Floor;
  index: number;
  itemHeight: number;
  scrollY: SharedValue<number>;
  onPress: (floor: Floor) => void;
};

const accentByFloor = {
  blue: colors.accent.electric,
  purple: colors.accent.purple,
  emerald: colors.accent.emerald,
  gold: colors.accent.gold
};

export const FloorCard = memo(function FloorCard({ floor, index, itemHeight, scrollY, onPress }: Props) {
  const press = useSharedValue(0);
  const pulse = useSharedValue(0);
  const active = floor.status === "active";
  const accent = accentByFloor[floor.accent];

  useEffect(() => {
    if (active) {
      pulse.value = withRepeat(
        withSequence(withTiming(1, { duration: 900 }), withTiming(0, { duration: 900 })),
        -1,
        true
      );
      return () => cancelAnimation(pulse);
    }

    cancelAnimation(pulse);
    pulse.value = 0;
  }, [active, pulse]);

  const cardStyle = useAnimatedStyle(() => {
    const distance = Math.abs(scrollY.value - index * itemHeight);
    const focus = interpolate(distance, [0, itemHeight * 0.75, itemHeight * 1.6], [1, 0.55, 0], Extrapolation.CLAMP);
    const activePulse = active ? interpolate(pulse.value, [0, 1], [0, 1]) : 0;

    return {
      opacity: interpolate(distance, [0, itemHeight * 2.2], [1, 0.66], Extrapolation.CLAMP),
      transform: [
        { translateY: interpolate(focus, [0, 1], [10, -4]) },
        { translateX: interpolate(focus, [0, 1], [0, index % 2 === 0 ? 8 : -2]) },
        { scale: interpolate(focus, [0, 1], [0.94, active ? 1.035 : 1.01]) - press.value * 0.025 }
      ],
      shadowOpacity: active ? 0.34 + activePulse * 0.16 : 0.22
    };
  });

  const artStyle = useAnimatedStyle(() => {
    const distance = scrollY.value - index * itemHeight;
    return {
      transform: [
        { translateY: interpolate(distance, [-itemHeight, itemHeight], [-10, 10], Extrapolation.CLAMP) },
        { rotate: `${interpolate(distance, [-itemHeight, itemHeight], [-5, 5], Extrapolation.CLAMP)}deg` }
      ]
    };
  });

  return (
    <AnimatedPressable
      entering={FadeInUp.delay(index * 70).duration(480).springify()}
      onPress={() => onPress(floor)}
      onPressIn={() => {
        press.value = withSpring(1, { damping: 12, stiffness: 260 });
      }}
      onPressOut={() => {
        press.value = withSpring(0, { damping: 14, stiffness: 240 });
      }}
      style={[styles.cardShell, active && styles.activeShell, floor.locked && styles.lockedShell, cardStyle]}
    >
      <LinearGradient
        colors={floor.locked ? gradients.lockedCard : active ? gradients.activeCard : gradients.unlockedCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.cardTop}>
          <View style={[styles.floorBadge, { borderColor: accent }]}>
            <Text style={[styles.floorBadgeText, { color: floor.locked ? colors.text.muted : accent }]}>
              {String(floor.floorNumber).padStart(2, "0")}
            </Text>
          </View>
          <View style={[styles.statusPill, active && styles.activePill, floor.locked && styles.lockedPill]}>
            <Ionicons
              color={floor.locked ? colors.text.muted : active ? colors.text.inverse : accent}
              name={floor.locked ? "lock-closed" : active ? "radio" : floor.status === "complete" ? "checkmark" : "sparkles"}
              size={14}
            />
            <Text style={[styles.statusText, active && styles.activeStatusText, floor.locked && styles.lockedText]}>
              {floor.locked ? "Locked" : active ? "Now" : floor.status === "complete" ? "Done" : "Open"}
            </Text>
          </View>
        </View>

        <View style={styles.contentRow}>
          <View style={styles.copy}>
            <Text style={[styles.title, floor.locked && styles.lockedText]} numberOfLines={1}>
              {floor.title}
            </Text>
            <Text style={[styles.subtitle, floor.locked && styles.lockedText]} numberOfLines={2}>
              {floor.subtitle}
            </Text>
          </View>
          <Animated.View style={[styles.thumbnail, { borderColor: accent }, artStyle]}>
            <View style={[styles.thumbnailBeam, { backgroundColor: accent }]} />
            <Ionicons color={floor.locked ? colors.text.muted : accent} name={floor.locked ? "lock-closed" : "cube"} size={34} />
          </Animated.View>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons color={colors.accent.gold} name="flash" size={14} />
            <Text style={styles.metaText}>{floor.xpReward} XP</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons color={colors.text.secondary} name="time" size={14} />
            <Text style={styles.metaText}>{floor.estimatedDuration}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons color={colors.text.secondary} name="albums" size={14} />
            <Text style={styles.metaText}>{floor.lessonCount}</Text>
          </View>
        </View>

        <FloorProgressIndicator progress={floor.progress} locked={floor.locked} active={active} />
      </LinearGradient>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  cardShell: {
    marginLeft: 72,
    marginRight: spacing.lg,
    marginVertical: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: "rgba(255,255,255,0.05)",
    shadowColor: colors.accent.blue,
    ...shadows.card
  },
  activeShell: {
    shadowColor: colors.accent.purple
  },
  lockedShell: {
    shadowColor: "#000"
  },
  card: {
    minHeight: 182,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.soft,
    padding: spacing.lg,
    overflow: "hidden"
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  floorBadge: {
    width: 48,
    height: 36,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.07)"
  },
  floorBadgeText: {
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  },
  statusPill: {
    height: 30,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  activePill: {
    borderColor: "rgba(70,240,255,0.54)",
    backgroundColor: colors.accent.electric
  },
  lockedPill: {
    borderColor: colors.border.locked,
    backgroundColor: "rgba(255,255,255,0.04)"
  },
  statusText: {
    color: colors.text.primary,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  activeStatusText: {
    color: colors.text.inverse
  },
  contentRow: {
    marginTop: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  copy: {
    flex: 1
  },
  title: {
    color: colors.text.primary,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  },
  subtitle: {
    marginTop: 5,
    color: colors.text.secondary,
    fontSize: typography.size.label,
    lineHeight: 19,
    fontWeight: "600",
    letterSpacing: 0
  },
  thumbnail: {
    width: 74,
    height: 74,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    overflow: "hidden"
  },
  thumbnailBeam: {
    position: "absolute",
    width: 26,
    height: 120,
    opacity: 0.18,
    transform: [{ rotate: "32deg" }]
  },
  metaRow: {
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  metaText: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  lockedText: {
    color: colors.text.muted
  }
});
