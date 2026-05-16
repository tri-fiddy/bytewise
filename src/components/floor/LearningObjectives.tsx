import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors, radius, spacing, typography } from "@/theme";

type Props = {
  objectives: string[];
};

export function LearningObjectives({ objectives }: Props) {
  return (
    <Animated.View entering={FadeInUp.delay(220).duration(460).springify()} style={styles.section}>
      <Text style={styles.heading}>Objectives</Text>
      <View style={styles.stack}>
        {objectives.map((objective, index) => (
          <Animated.View
            entering={FadeInUp.delay(320 + index * 90).duration(420).springify()}
            key={objective}
            style={styles.item}
          >
            <View style={styles.iconWrap}>
              <Ionicons color={colors.accent.emerald} name="checkmark" size={16} />
            </View>
            <Text style={styles.itemText}>{objective}</Text>
          </Animated.View>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl
  },
  heading: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: 0
  },
  stack: {
    marginTop: spacing.md,
    gap: spacing.sm
  },
  item: {
    minHeight: 58,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.07)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    gap: spacing.md
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: "rgba(53,242,164,0.12)",
    alignItems: "center",
    justifyContent: "center"
  },
  itemText: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    letterSpacing: 0
  }
});
