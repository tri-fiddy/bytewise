import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, shadows, spacing, typography } from "@/theme";

export function TimedMatchCard() {
  return (
    <Animated.View entering={FadeInUp.delay(140).duration(420).springify()} style={styles.card}>
      <View style={styles.iconWrap}>
        <Ionicons color={colors.accent.electric} name="timer" size={23} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.kicker}>MATCH SPRINT</Text>
        <Text style={styles.title}>90 sec</Text>
      </View>
      <Pressable accessibilityRole="button" style={styles.button}>
        <Ionicons color={colors.text.inverse} name="play" size={18} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 92,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.bright,
    backgroundColor: "rgba(12,21,40,0.88)",
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    ...shadows.glowBlue
  },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: radius.lg,
    backgroundColor: "rgba(70,240,255,0.13)",
    alignItems: "center",
    justifyContent: "center"
  },
  copy: {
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
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.electric,
    alignItems: "center",
    justifyContent: "center"
  }
});
