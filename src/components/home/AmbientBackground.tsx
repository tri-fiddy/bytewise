import { memo, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming
} from "react-native-reanimated";

import { colors, gradients } from "@/theme";

export const AmbientBackground = memo(function AmbientBackground() {
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2600 }),
        withTiming(0, { duration: 2600 })
      ),
      -1,
      true
    );
  }, [pulse]);

  const topBandStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.2, 0.42]),
    transform: [
      { translateY: interpolate(pulse.value, [0, 1], [0, -16]) },
      { rotate: "-14deg" },
      { scaleY: interpolate(pulse.value, [0, 1], [1, 1.05]) }
    ]
  }));
  const bottomBandStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.18, 0.34]),
    transform: [
      { translateY: interpolate(pulse.value, [0, 1], [0, 18]) },
      { rotate: "10deg" },
      { scaleY: interpolate(pulse.value, [0, 1], [1, 1.06]) }
    ]
  }));
  const scanStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 0.52, 1], [0.05, 0.22, 0.05]),
    transform: [{ translateY: interpolate(pulse.value, [0, 1], [-80, 86]) }]
  }));

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient colors={gradients.appBackground} style={StyleSheet.absoluteFill} />
      <View style={styles.grid} />
      <Animated.View style={[styles.lightBand, styles.lightBandTop, topBandStyle]} />
      <Animated.View style={[styles.lightBand, styles.lightBandBottom, bottomBandStyle]} />
      <Animated.View style={[styles.scanLine, scanStyle]} />
      <LinearGradient
        colors={["rgba(5,8,22,0)", "rgba(5,8,22,0.72)", colors.background.midnight]}
        style={styles.vignette}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  grid: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.14,
    borderColor: "rgba(70,240,255,0.12)",
    borderWidth: 1,
    transform: [{ scaleX: 1.3 }, { rotate: "-12deg" }]
  },
  lightBand: {
    position: "absolute",
    left: -120,
    right: -120,
    height: 190,
    backgroundColor: "rgba(70,240,255,0.13)"
  },
  lightBandTop: {
    top: 42
  },
  lightBandBottom: {
    bottom: 96,
    backgroundColor: "rgba(155,92,255,0.12)"
  },
  scanLine: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "44%",
    height: 2,
    backgroundColor: "rgba(70,240,255,0.5)"
  },
  vignette: {
    ...StyleSheet.absoluteFillObject
  }
});
