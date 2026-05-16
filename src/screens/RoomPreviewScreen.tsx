import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import Animated, { FadeInUp } from "react-native-reanimated";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { getRoomsForFloor } from "@/features/rooms/rooms.mock";
import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "RoomPreview">;

export function RoomPreviewScreen({ route, navigation }: Props) {
  const rooms = getRoomsForFloor(route.params.floorId);
  const room = rooms.find((item) => item.id === route.params.roomId) ?? rooms[0];

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <View style={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons color={colors.text.primary} name="chevron-back" size={22} />
        </Pressable>

        <Animated.View entering={FadeInUp.duration(480).springify()} style={styles.cardShell}>
          <LinearGradient colors={gradients.activeCard} style={styles.card}>
            <View style={styles.iconWrap}>
              <Ionicons color={colors.accent.electric} name="cube" size={54} />
            </View>
            <Text style={styles.kicker}>ROOM {room.roomNumber}</Text>
            <Text style={styles.title}>{room.title}</Text>
            <Text style={styles.subtitle}>{room.objective}</Text>

            <View style={styles.stats}>
              <Text style={styles.stat}>{room.challengeCount} challenges</Text>
              <Text style={styles.stat}>{room.xpReward} XP</Text>
              <Text style={styles.stat}>{room.estimatedDuration}</Text>
            </View>

            <Pressable
              accessibilityRole="button"
              disabled={room.status === "locked"}
              onPress={() => navigation.navigate("Question", { roomId: room.id, floorId: room.floorId })}
              style={[styles.cta, room.status === "locked" && styles.ctaDisabled]}
            >
              <Text style={[styles.ctaText, room.status === "locked" && styles.disabledText]}>
                {room.status === "locked" ? "Locked" : "Start Room"}
              </Text>
              <Ionicons color={room.status === "locked" ? colors.text.muted : colors.text.inverse} name="arrow-forward" size={19} />
            </Pressable>
          </LinearGradient>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    paddingTop: 56,
    justifyContent: "center"
  },
  backButton: {
    position: "absolute",
    left: spacing.lg,
    top: 56,
    width: 46,
    height: 46,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2
  },
  cardShell: {
    borderRadius: radius.xl,
    ...shadows.glowPurple
  },
  card: {
    minHeight: 482,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.bright,
    padding: spacing.xl,
    alignItems: "center",
    justifyContent: "center"
  },
  iconWrap: {
    width: 112,
    height: 112,
    borderRadius: 34,
    borderWidth: 1,
    borderColor: colors.border.bright,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center"
  },
  kicker: {
    marginTop: spacing.xl,
    color: colors.accent.electric,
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
    textAlign: "center",
    letterSpacing: 0
  },
  subtitle: {
    marginTop: spacing.md,
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0
  },
  stats: {
    marginTop: spacing.xl,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.sm
  },
  stat: {
    overflow: "hidden",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  cta: {
    marginTop: spacing["2xl"],
    height: 56,
    minWidth: 178,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.electric,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm
  },
  ctaDisabled: {
    backgroundColor: "rgba(255,255,255,0.08)"
  },
  ctaText: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  disabledText: {
    color: colors.text.muted
  }
});
