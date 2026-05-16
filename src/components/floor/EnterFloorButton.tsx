import { Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from "react-native-reanimated";

import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { colors, gradients, radius, shadows, spacing, typography } from "@/theme";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = {
  disabled?: boolean;
  onPress: () => void;
};

export function EnterFloorButton({ disabled, onPress }: Props) {
  const press = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - press.value * 0.035 }]
  }));

  const handlePress = () => {
    playHaptic("softImpact");
    playSoundFx("tap");
    onPress();
  };

  return (
    <AnimatedPressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={handlePress}
      onPressIn={() => {
        press.value = withSpring(1, { damping: 12, stiffness: 260 });
      }}
      onPressOut={() => {
        press.value = withSpring(0, { damping: 14, stiffness: 240 });
      }}
      style={[styles.shell, disabled && styles.disabled, animatedStyle]}
    >
      <LinearGradient colors={disabled ? gradients.lockedCard : gradients.bluePurple} style={styles.button}>
        <Text style={[styles.label, disabled && styles.disabledText]}>
          {disabled ? "Floor Locked" : "Enter Floor"}
        </Text>
        <Ionicons color={disabled ? colors.text.muted : colors.text.inverse} name="arrow-forward" size={20} />
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  shell: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing["2xl"],
    borderRadius: radius.pill,
    ...shadows.glowBlue
  },
  disabled: {
    opacity: 0.62
  },
  button: {
    height: 58,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  label: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  disabledText: {
    color: colors.text.muted
  }
});
