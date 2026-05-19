import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import { FloorBriefing } from "@/types/briefing";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = {
  briefing: FloorBriefing;
  onOpen: () => void;
};

export const OptionalBriefingPreview = memo(function OptionalBriefingPreview({ briefing, onOpen }: Props) {
  const press = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - press.value * 0.025 }]
  }));
  const previewTags = briefing.topicTags.slice(0, 2);

  return (
    <Animated.View entering={FadeInUp.delay(560).duration(440).springify()} style={styles.wrap}>
      <AnimatedPressable
        accessibilityHint="Opens an optional room briefing."
        accessibilityRole="button"
        onPress={onOpen}
        onPressIn={() => {
          press.value = withSpring(1, { damping: 12, stiffness: 260 });
        }}
        onPressOut={() => {
          press.value = withSpring(0, { damping: 14, stiffness: 240 });
        }}
        style={[styles.shell, animatedStyle]}
      >
        <LinearGradient colors={gradients.unlockedCard} style={styles.card}>
          <View style={styles.topRow}>
            <View style={styles.iconWrap}>
              <Ionicons color={colors.accent.gold} name="reader" size={20} />
            </View>
            <View style={styles.headingCopy}>
              <Text style={styles.eyebrow}>OPTIONAL BRIEFING</Text>
              <Text style={styles.title}>{briefing.title}</Text>
            </View>
            <View style={styles.timePill}>
              <Ionicons color={colors.accent.electric} name="time" size={14} />
              <Text style={styles.timeText}>{briefing.estimatedReadTime}</Text>
            </View>
          </View>

          <Text style={styles.summary} numberOfLines={3}>{briefing.summary}</Text>

          <View style={styles.footer}>
            <View style={styles.tags}>
              {previewTags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText} numberOfLines={1}>{tag}</Text>
                </View>
              ))}
            </View>
            <View style={styles.openCta}>
              <Text style={styles.openText}>Read</Text>
              <Ionicons color={colors.text.inverse} name="arrow-forward" size={16} />
            </View>
          </View>
        </LinearGradient>
      </AnimatedPressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: spacing.sm
  },
  shell: {
    borderRadius: radius.lg,
    ...shadows.card
  },
  card: {
    minHeight: 190,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.28)",
    padding: spacing.lg,
    overflow: "hidden"
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.34)",
    backgroundColor: "rgba(255,211,106,0.11)",
    alignItems: "center",
    justifyContent: "center"
  },
  headingCopy: {
    flex: 1
  },
  eyebrow: {
    color: colors.accent.gold,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    marginTop: 2,
    color: colors.text.primary,
    fontSize: 19,
    lineHeight: 24,
    fontWeight: "900",
    letterSpacing: 0
  },
  timePill: {
    minHeight: 32,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm
  },
  timeText: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  summary: {
    marginTop: spacing.md,
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    letterSpacing: 0
  },
  footer: {
    marginTop: spacing.lg,
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md
  },
  tags: {
    flex: 1,
    flexDirection: "row",
    gap: spacing.sm
  },
  tag: {
    maxWidth: 132,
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
  openCta: {
    minWidth: 82,
    minHeight: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.gold,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.md
  },
  openText: {
    color: colors.text.inverse,
    fontSize: typography.size.label,
    fontWeight: "900",
    letterSpacing: 0
  }
});
