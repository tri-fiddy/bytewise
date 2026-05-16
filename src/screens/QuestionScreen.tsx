import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { getRoomsForFloor } from "@/features/rooms/rooms.mock";
import { colors, gradients, radius, spacing, typography } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Question">;

export function QuestionScreen({ route, navigation }: Props) {
  const rooms = getRoomsForFloor(route.params.floorId);
  const room = rooms.find((item) => item.id === route.params.roomId) ?? rooms[0];

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <View style={styles.content}>
        <LinearGradient colors={gradients.panel} style={styles.challenge}>
          <Text style={styles.kicker}>{room.title.toUpperCase()}</Text>
          <Text style={styles.title}>Challenge flow arrives next.</Text>
          <Text style={styles.subtitle}>
            Phase 4 now routes cleanly into this question surface. The full mini-game engine starts from here.
          </Text>
          <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} style={styles.cta}>
            <Ionicons color={colors.text.inverse} name="chevron-back" size={18} />
            <Text style={styles.ctaText}>Back to Room</Text>
          </Pressable>
        </LinearGradient>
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
    justifyContent: "center"
  },
  challenge: {
    minHeight: 420,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.soft,
    padding: spacing.xl,
    alignItems: "center",
    justifyContent: "center"
  },
  kicker: {
    color: colors.accent.electric,
    fontSize: typography.size.caption,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  title: {
    marginTop: spacing.md,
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
  cta: {
    marginTop: spacing["2xl"],
    height: 52,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.electric,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm
  },
  ctaText: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  }
});
