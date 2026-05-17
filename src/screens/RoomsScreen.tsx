import { useCallback, useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { RoomCarousel } from "@/components/rooms/RoomCarousel";
import { getFloorForProgress, getRoomsForProgress } from "@/features/progress/progression";
import { useProgressSnapshot } from "@/hooks/useProgressSnapshot";
import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { colors, radius, spacing, typography } from "@/theme";
import { RootStackParamList } from "@/types/navigation";
import { Room } from "@/types/room";

type Props = NativeStackScreenProps<RootStackParamList, "Rooms">;

export function RoomsScreen({ route, navigation }: Props) {
  const progress = useProgressSnapshot();
  const floor = useMemo(() => getFloorForProgress(route.params.floorId, progress), [progress, route.params.floorId]);
  const rooms = useMemo(() => getRoomsForProgress(floor.id, progress), [floor.id, progress]);

  const handlePressRoom = useCallback((room: Room) => {
    playHaptic(room.status === "locked" ? "warning" : "softImpact");
    playSoundFx(room.status === "locked" ? "wrong" : "tap");
    navigation.navigate("RoomPreview", { roomId: room.id, floorId: floor.id });
  }, [floor.id, navigation]);

  const handleBack = useCallback(() => {
    playHaptic("selection");
    playSoundFx("tap");
    navigation.goBack();
  }, [navigation]);

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Animated.View entering={FadeInDown.duration(460).springify()} style={styles.header}>
          <Pressable accessibilityRole="button" onPress={handleBack} style={styles.backButton}>
            <Ionicons color={colors.text.primary} name="chevron-back" size={22} />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={styles.kicker}>FLOOR {floor.floorNumber}</Text>
            <Text style={styles.title}>{floor.title}</Text>
            <Text style={styles.subtitle}>{floor.subtitle}</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(120).duration(440).springify()} style={styles.progressPanel}>
          <View>
            <Text style={styles.panelLabel}>Hallway Sync</Text>
            <Text style={styles.panelValue}>{Math.round(floor.progress * 100)}%</Text>
          </View>
          <View style={styles.panelDivider} />
          <View>
            <Text style={styles.panelLabel}>Rooms</Text>
            <Text style={styles.panelValue}>{rooms.length}</Text>
          </View>
          <View style={styles.panelDivider} />
          <View>
            <Text style={styles.panelLabel}>Reward</Text>
            <Text style={styles.panelValue}>{floor.xpReward}</Text>
          </View>
        </Animated.View>

        <RoomCarousel rooms={rooms} onPressRoom={handlePressRoom} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  },
  content: {
    paddingTop: 56,
    paddingBottom: spacing["2xl"]
  },
  header: {
    marginHorizontal: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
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
  headerCopy: {
    flex: 1
  },
  kicker: {
    color: colors.accent.electric,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    marginTop: 2,
    color: colors.text.primary,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "900",
    letterSpacing: 0
  },
  subtitle: {
    marginTop: 2,
    color: colors.text.secondary,
    fontSize: typography.size.label,
    lineHeight: 18,
    fontWeight: "700",
    letterSpacing: 0
  },
  progressPanel: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
    minHeight: 92,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.075)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: spacing.lg
  },
  panelDivider: {
    width: 1,
    height: 42,
    backgroundColor: "rgba(255,255,255,0.11)"
  },
  panelLabel: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0
  },
  panelValue: {
    marginTop: 4,
    color: colors.text.primary,
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  }
});
