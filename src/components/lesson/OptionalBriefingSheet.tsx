import { memo } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";

import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";
import { FloorBriefing } from "@/types/briefing";

type Props = {
  briefing: FloorBriefing;
  visible: boolean;
  onClose: () => void;
};

export const OptionalBriefingSheet = memo(function OptionalBriefingSheet({ briefing, visible, onClose }: Props) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View accessibilityViewIsModal style={styles.modalRoot}>
        <Animated.View entering={FadeIn.duration(180)} style={styles.backdrop}>
          <Pressable accessibilityLabel="Close briefing" onPress={onClose} style={StyleSheet.absoluteFill} />
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(360).springify()} style={styles.sheetFrame}>
          <LinearGradient colors={gradients.panel} style={styles.sheet}>
            <View style={styles.handle} />

            <View style={styles.header}>
              <View style={styles.iconWrap}>
                <Ionicons color={colors.accent.gold} name="reader" size={22} />
              </View>
              <View style={styles.headerCopy}>
                <Text style={styles.eyebrow}>{briefing.eyebrow.toUpperCase()}</Text>
                <Text style={styles.title}>{briefing.title}</Text>
              </View>
              <Pressable accessibilityRole="button" onPress={onClose} style={styles.closeButton}>
                <Ionicons color={colors.text.primary} name="close" size={20} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
              <View style={styles.metaRow}>
                <View style={styles.metaPill}>
                  <Ionicons color={colors.accent.electric} name="time" size={15} />
                  <Text style={styles.metaText}>{briefing.estimatedReadTime}</Text>
                </View>
                {briefing.topicTags.slice(0, 2).map((tag) => (
                  <View key={tag} style={styles.metaPill}>
                    <Text style={styles.metaText} numberOfLines={1}>{tag}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.summary}>{briefing.summary}</Text>

              <View style={styles.articleStack}>
                {briefing.articleParagraphs.map((paragraph, index) => (
                  <Animated.View
                    entering={FadeInUp.delay(120 + index * 70).duration(320).springify()}
                    key={`${briefing.id}-paragraph-${index}`}
                  >
                    <Text style={styles.articleParagraph}>{paragraph}</Text>
                  </Animated.View>
                ))}
              </View>
            </ScrollView>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end"
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay.veil
  },
  sheetFrame: {
    maxHeight: "86%",
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    ...shadows.glowPurple
  },
  sheet: {
    maxHeight: "100%",
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: colors.border.bright,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    overflow: "hidden"
  },
  handle: {
    alignSelf: "center",
    width: 46,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.26)"
  },
  header: {
    marginTop: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.34)",
    backgroundColor: "rgba(255,211,106,0.11)",
    alignItems: "center",
    justifyContent: "center"
  },
  headerCopy: {
    flex: 1
  },
  eyebrow: {
    color: colors.accent.gold,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    marginTop: 3,
    color: colors.text.primary,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: "900",
    letterSpacing: 0
  },
  closeButton: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center"
  },
  scrollContent: {
    paddingTop: spacing.lg,
    paddingBottom: spacing["3xl"],
    gap: spacing.lg
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  metaPill: {
    minHeight: 34,
    maxWidth: "100%",
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.md
  },
  metaText: {
    color: colors.text.secondary,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  summary: {
    color: colors.text.primary,
    fontSize: 18,
    lineHeight: 26,
    fontWeight: "800",
    letterSpacing: 0
  },
  articleStack: {
    gap: spacing.lg
  },
  articleParagraph: {
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: 24,
    fontWeight: "700",
    letterSpacing: 0
  }
});
