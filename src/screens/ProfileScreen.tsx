import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useShallow } from "zustand/react/shallow";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { AccuracyHistory } from "@/components/profile/AccuracyHistory";
import { StreakPanel } from "@/components/profile/StreakPanel";
import { XPStatsPanel } from "@/components/profile/XPStatsPanel";
import { useProgressStore } from "@/state/progressStore";
import { colors, radius, spacing, typography } from "@/theme";

export function ProfileScreen() {
  const {
    completedRoomIds,
    lastLearningDate,
    lessonAttemptHistory,
    streak,
    unlockedAchievementIds,
    xp
  } = useProgressStore(
    useShallow((state) => ({
      completedRoomIds: state.completedRoomIds,
      lastLearningDate: state.lastLearningDate,
      lessonAttemptHistory: state.lessonAttemptHistory,
      streak: state.streak,
      unlockedAchievementIds: state.unlockedAchievementIds,
      xp: state.xp
    }))
  );

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <Animated.View entering={FadeInDown.duration(420).springify()} style={styles.header}>
            <View style={styles.avatar}>
              <Ionicons color={colors.accent.electric} name="person" size={28} />
            </View>
            <View style={styles.headerCopy}>
              <Text style={styles.kicker}>PROFILE</Text>
              <Text style={styles.title}>Tower runner</Text>
            </View>
          </Animated.View>

          <StreakPanel lastLearningDate={lastLearningDate} streak={streak} />
          <XPStatsPanel achievements={unlockedAchievementIds.length} completedRooms={completedRoomIds.length} totalXp={xp} />
          <AccuracyHistory attempts={lessonAttemptHistory} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  },
  safeArea: {
    flex: 1
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 124,
    gap: spacing.lg
  },
  header: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.bright,
    backgroundColor: "rgba(70,240,255,0.1)",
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
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "900",
    letterSpacing: 0
  }
});
