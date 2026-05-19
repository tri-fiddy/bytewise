import { memo, useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  cancelAnimation,
  Extrapolation,
  FadeInRight,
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
import { Room } from "@/types/room";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = {
  room: Room;
  index: number;
  cardWidth: number;
  scrollX: SharedValue<number>;
  onPress: (room: Room) => void;
};

const accentMap = {
  blue: colors.accent.electric,
  purple: colors.accent.purple,
  emerald: colors.accent.emerald,
  gold: colors.accent.gold
};

export const RoomCard = memo(function RoomCard({ room, index, cardWidth, scrollX, onPress }: Props) {
  const press = useSharedValue(0);
  const pulse = useSharedValue(0);
  const active = room.status === "active";
  const locked = room.status === "locked";
  const accent = accentMap[room.accent];

  useEffect(() => {
    if (active) {
      pulse.value = withRepeat(
        withSequence(withTiming(1, { duration: 820 }), withTiming(0, { duration: 820 })),
        -1,
        true
      );
      return () => cancelAnimation(pulse);
    }

    cancelAnimation(pulse);
    pulse.value = 0;
  }, [active, pulse]);

  const cardStyle = useAnimatedStyle(() => {
    const distance = Math.abs(scrollX.value - index * cardWidth);
    const focus = interpolate(distance, [0, cardWidth], [1, 0], Extrapolation.CLAMP);
    const activePulse = active ? interpolate(pulse.value, [0, 1], [0, 1]) : 0;

    return {
      opacity: interpolate(focus, [0, 1], [0.54, 1]),
      transform: [
        { translateY: interpolate(focus, [0, 1], [24, 0]) },
        { scale: interpolate(focus, [0, 1], [0.88, 1]) - press.value * 0.03 }
      ],
      shadowOpacity: active ? 0.34 + activePulse * 0.16 : 0.2
    };
  });

  return (
    <AnimatedPressable
      entering={FadeInRight.delay(index * 70).duration(460).springify()}
      disabled={locked}
      onPress={() => onPress(room)}
      onPressIn={() => {
        press.value = withSpring(1, { damping: 12, stiffness: 260 });
      }}
      onPressOut={() => {
        press.value = withSpring(0, { damping: 14, stiffness: 240 });
      }}
      style={[styles.shell, { width: cardWidth }, active && styles.activeShell, locked && styles.lockedShell, cardStyle]}
    >
      <LinearGradient
        colors={locked ? gradients.lockedCard : active ? gradients.activeCard : gradients.unlockedCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.topRow}>
          <View style={[styles.roomBadge, { borderColor: accent }]}>
            <Text style={[styles.roomBadgeText, { color: locked ? colors.text.muted : accent }]}>
              R{room.roomNumber}
            </Text>
          </View>
          <View style={[styles.statusPill, active && styles.activePill, locked && styles.lockedPill]}>
            <Ionicons
              color={locked ? colors.text.muted : active ? colors.text.inverse : accent}
              name={locked ? "lock-closed" : room.status === "complete" ? "checkmark" : active ? "radio" : "sparkles"}
              size={14}
            />
            <Text style={[styles.statusText, active && styles.activeStatusText, locked && styles.lockedText]}>
              {locked ? "Locked" : room.status === "complete" ? "Cleared" : active ? "Live" : "Ready"}
            </Text>
          </View>
        </View>

        <View style={styles.artWrap}>
          <View style={[styles.art, { borderColor: accent }]}>
            <View style={[styles.artBeam, { backgroundColor: accent }]} />
            <Ionicons color={locked ? colors.text.muted : accent} name={room.difficulty === "Boss" ? "diamond" : "cube"} size={42} />
          </View>
        </View>

        <Text style={[styles.title, locked && styles.lockedText]} numberOfLines={2}>{room.title}</Text>
        <Text style={[styles.subtitle, locked && styles.lockedText]} numberOfLines={2}>{room.subtitle}</Text>
        <View style={styles.tagRow}>
          {room.topicTags.slice(0, 2).map((tag) => (
            <View key={tag} style={styles.tagPill}>
              <Text style={styles.tagText} numberOfLines={1}>{tag}</Text>
            </View>
          ))}
        </View>

        <View style={styles.metaGrid}>
          <View style={styles.metaItem}>
            <Ionicons color={colors.text.secondary} name="time" size={14} />
            <Text style={styles.metaText}>{room.estimatedDuration}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons color={colors.text.secondary} name="help-buoy" size={14} />
            <Text style={styles.metaText}>{room.challengeCount}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons color={accent} name="cellular" size={14} />
            <Text style={styles.metaText}>{room.difficulty}</Text>
          </View>
        </View>

        <Text style={styles.objective} numberOfLines={2}>{room.objectives[1] ?? room.objective}</Text>
        <FloorProgressIndicator progress={room.progress} locked={locked} active={active} />
      </LinearGradient>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  shell: {
    height: 418,
    borderRadius: radius.xl,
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
    flex: 1,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.soft,
    padding: spacing.lg,
    overflow: "hidden"
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  roomBadge: {
    width: 46,
    height: 34,
    borderRadius: radius.md,
    borderWidth: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center"
  },
  roomBadgeText: {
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
  artWrap: {
    marginTop: spacing.xl,
    alignItems: "center"
  },
  art: {
    width: 104,
    height: 104,
    borderRadius: 32,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    overflow: "hidden"
  },
  artBeam: {
    position: "absolute",
    width: 34,
    height: 170,
    opacity: 0.18,
    transform: [{ rotate: "30deg" }]
  },
  title: {
    marginTop: spacing.xl,
    color: colors.text.primary,
    fontSize: 26,
    lineHeight: 31,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  subtitle: {
    marginTop: spacing.sm,
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0
  },
  tagRow: {
    marginTop: spacing.sm,
    minHeight: 28,
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.xs
  },
  tagPill: {
    maxWidth: 132,
    height: 26,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.06)",
    justifyContent: "center",
    paddingHorizontal: spacing.sm
  },
  tagText: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  metaGrid: {
    marginTop: spacing.lg,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.sm
  },
  metaItem: {
    height: 28,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.06)",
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
  objective: {
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    color: colors.text.muted,
    fontSize: typography.size.caption,
    lineHeight: 17,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0
  },
  lockedText: {
    color: colors.text.muted
  }
});
