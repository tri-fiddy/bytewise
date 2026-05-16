import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn, FadeInDown, FadeOut } from "react-native-reanimated";

import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";

type Props = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ExitLessonConfirmation({ visible, onCancel, onConfirm }: Props) {
  const handleCancel = () => {
    playHaptic("selection");
    playSoundFx("tap");
    onCancel();
  };

  const handleConfirm = () => {
    playHaptic("warning");
    playSoundFx("exit");
    onConfirm();
  };

  return (
    <Modal animationType="none" transparent visible={visible} onRequestClose={handleCancel}>
      <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(160)} style={styles.overlay}>
        <Pressable accessibilityRole="button" style={StyleSheet.absoluteFill} onPress={handleCancel} />
        <Animated.View entering={FadeInDown.duration(300).springify()} style={styles.dialogShell}>
          <LinearGradient colors={gradients.panel} style={styles.dialog}>
            <View style={styles.iconHalo}>
              <Ionicons color={colors.accent.gold} name="warning" size={24} />
            </View>
            <Text style={styles.kicker}>LESSON IN PROGRESS</Text>
            <Text style={styles.title}>Leave this room?</Text>
            <Text style={styles.copy}>Your current challenge run will reset, but saved mastery and practice history stay intact.</Text>
            <View style={styles.actions}>
              <Pressable accessibilityRole="button" onPress={handleCancel} style={[styles.button, styles.secondaryButton]}>
                <Text style={styles.secondaryText}>Stay</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={handleConfirm} style={[styles.button, styles.primaryButton]}>
                <Text style={styles.primaryText}>Exit</Text>
                <Ionicons color={colors.text.inverse} name="arrow-forward" size={17} />
              </Pressable>
            </View>
          </LinearGradient>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundColor: "rgba(5,8,22,0.72)",
    padding: spacing.lg
  },
  dialogShell: {
    width: "100%",
    maxWidth: 520,
    borderRadius: radius.xl,
    ...shadows.glowGold
  },
  dialog: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.36)",
    padding: spacing.xl,
    alignItems: "center",
    gap: spacing.md
  },
  iconHalo: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(255,211,106,0.42)",
    backgroundColor: "rgba(255,211,106,0.12)",
    alignItems: "center",
    justifyContent: "center"
  },
  kicker: {
    color: colors.accent.gold,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    color: colors.text.primary,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0
  },
  copy: {
    color: colors.text.secondary,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0
  },
  actions: {
    width: "100%",
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.sm
  },
  button: {
    flex: 1,
    minHeight: 54,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.border.soft,
    backgroundColor: "rgba(255,255,255,0.08)"
  },
  primaryButton: {
    backgroundColor: colors.accent.gold
  },
  secondaryText: {
    color: colors.text.primary,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  primaryText: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  }
});
