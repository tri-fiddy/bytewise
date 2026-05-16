import { Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { colors, radius, spacing, typography } from "@/theme";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = {
  disabled?: boolean;
  onPress: () => void;
};

export function StartLessonButton({ disabled, onPress }: Props) {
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
      style={[styles.button, disabled && styles.disabled, animatedStyle]}
    >
      <Text style={[styles.text, disabled && styles.disabledText]}>{disabled ? "Locked" : "Start Lesson"}</Text>
      <Ionicons color={disabled ? colors.text.muted : colors.text.inverse} name="play" size={18} />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 58,
    borderRadius: radius.pill,
    backgroundColor: colors.accent.electric,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm
  },
  disabled: {
    backgroundColor: "rgba(255,255,255,0.08)"
  },
  text: {
    color: colors.text.inverse,
    fontSize: typography.size.body,
    fontWeight: "900",
    letterSpacing: 0
  },
  disabledText: {
    color: colors.text.muted
  }
});
