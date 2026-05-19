import { useCallback, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { DifficultyBadge } from "@/components/lesson/DifficultyBadge";
import { LessonObjectives } from "@/components/lesson/LessonObjectives";
import { LessonRewards } from "@/components/lesson/LessonRewards";
import { OptionalBriefingPreview } from "@/components/lesson/OptionalBriefingPreview";
import { OptionalBriefingSheet } from "@/components/lesson/OptionalBriefingSheet";
import { StartLessonButton } from "@/components/lesson/StartLessonButton";
import { getSystemDesignRoomBriefing } from "@/content/system-design-interview/courseContent";
import { getRoomsForProgress } from "@/features/progress/progression";
import { getQuestionsForRoom } from "@/features/questions/questions.mock";
import { useProgressSnapshot } from "@/hooks/useProgressSnapshot";
import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "RoomPreview">;

export function RoomPreviewScreen({ route, navigation }: Props) {
  const [briefingVisible, setBriefingVisible] = useState(false);
  const progress = useProgressSnapshot();
  const rooms = useMemo(() => getRoomsForProgress(route.params.floorId, progress), [progress, route.params.floorId]);
  const room = useMemo(() => rooms.find((item) => item.id === route.params.roomId) ?? rooms[0], [rooms, route.params.roomId]);
  const questions = useMemo(() => getQuestionsForRoom(room.id), [room.id]);
  const briefing = useMemo(() => getSystemDesignRoomBriefing(room.id), [room.id]);
  const objectives = useMemo(() => {
    if (room.objectives.length > 0) {
      return room.objectives;
    }

    const questionTypes = Array.from(new Set(questions.map((question) => question.type.replace(/-/g, " "))));

    return [
      room.subtitle,
      `Clear ${questions.length} fast challenge${questions.length === 1 ? "" : "s"} with instant feedback.`,
      `Practice ${questionTypes.join(", ")} interactions.`
    ];
  }, [questions, room.objectives.length, room.subtitle]);

  const handleBack = useCallback(() => {
    playHaptic("selection");
    playSoundFx("tap");
    navigation.goBack();
  }, [navigation]);

  const handleStartLesson = useCallback(() => {
    navigation.navigate("Question", { roomId: room.id, floorId: room.floorId });
  }, [navigation, room.floorId, room.id]);

  const handleOpenBriefing = useCallback(() => {
    playHaptic("selection");
    playSoundFx("tap");
    setBriefingVisible(true);
  }, []);

  const handleCloseBriefing = useCallback(() => {
    playHaptic("selection");
    playSoundFx("tap");
    setBriefingVisible(false);
  }, []);

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Animated.View entering={FadeInDown.duration(420).springify()} style={styles.topBar}>
          <Pressable accessibilityRole="button" onPress={handleBack} style={styles.backButton}>
            <Ionicons color={colors.text.primary} name="chevron-back" size={22} />
          </Pressable>
          <DifficultyBadge difficulty={room.difficulty} />
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(480).springify()} style={styles.cardShell}>
          <LinearGradient colors={gradients.activeCard} style={styles.card}>
            <View style={styles.iconWrap}>
              <Ionicons color={colors.accent.electric} name="cube" size={54} />
            </View>
            <Text style={styles.kicker}>ROOM {room.roomNumber}</Text>
            <Text style={styles.title}>{room.title}</Text>
            <Text style={styles.subtitle}>{room.subtitle}</Text>
            <View style={styles.tagRow}>
              {room.topicTags.slice(0, 3).map((tag) => (
                <View key={tag} style={styles.tagPill}>
                  <Text style={styles.tagText} numberOfLines={1}>{tag}</Text>
                </View>
              ))}
            </View>

            <View style={styles.readiness}>
              <View style={styles.readinessPulse} />
              <Text style={styles.readinessText}>{room.status === "locked" ? "Access sealed" : "Ready to enter"}</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {briefing ? <OptionalBriefingPreview briefing={briefing} onOpen={handleOpenBriefing} /> : null}
        <LessonObjectives objectives={objectives} />
        <LessonRewards challengeCount={questions.length} estimatedDuration={room.estimatedDuration} />
        <StartLessonButton
          disabled={room.status === "locked"}
          onPress={handleStartLesson}
        />
      </ScrollView>
      {briefing ? (
        <OptionalBriefingSheet
          briefing={briefing}
          visible={briefingVisible}
          onClose={handleCloseBriefing}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  },
  content: {
    padding: spacing.lg,
    paddingTop: 56,
    paddingBottom: spacing["3xl"],
    gap: spacing.lg
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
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
  cardShell: {
    borderRadius: radius.xl,
    ...shadows.glowPurple
  },
  card: {
    minHeight: 430,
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
  tagRow: {
    marginTop: spacing.lg,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.sm
  },
  tagPill: {
    maxWidth: 160,
    minHeight: 30,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.07)",
    justifyContent: "center",
    paddingHorizontal: spacing.sm
  },
  tagText: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  },
  readiness: {
    marginTop: spacing.xl,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)"
  },
  readinessPulse: {
    width: 9,
    height: 9,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.emerald
  },
  readinessText: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "800",
    letterSpacing: 0
  }
});
