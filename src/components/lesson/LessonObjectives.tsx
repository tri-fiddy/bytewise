import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, gradients, radius, spacing, typography } from "@/theme";

type Props = {
  objectives: string[];
};

export function LessonObjectives({ objectives }: Props) {
  return (
    <Animated.View entering={FadeInUp.delay(120).duration(420).springify()}>
      <LinearGradient colors={gradients.panel} style={styles.panel}>
        <Text style={styles.label}>Objectives</Text>
        {objectives.map((objective, index) => (
          <View key={objective} style={styles.row}>
            <View style={styles.dot}>
              <Text style={styles.dotText}>{index + 1}</Text>
            </View>
            <Text style={styles.copy}>{objective}</Text>
          </View>
        ))}
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    padding: spacing.lg,
    gap: spacing.md
  },
  label: {
    color: colors.text.primary,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  dot: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: "rgba(70,240,255,0.14)",
    borderWidth: 1,
    borderColor: colors.border.bright,
    alignItems: "center",
    justifyContent: "center"
  },
  dotText: {
    color: colors.accent.electric,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  copy: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    letterSpacing: 0
  }
});
