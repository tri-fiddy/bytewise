import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  Extrapolation,
  SharedValue,
  interpolate,
  useAnimatedStyle
} from "react-native-reanimated";

import { colors, gradients, radius, spacing } from "@/theme";

type Props = {
  count: number;
  itemHeight: number;
  scrollY: SharedValue<number>;
};

export function ElevatorRail({ count, itemHeight, scrollY }: Props) {
  const carStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollY.value,
          [0, itemHeight * Math.max(count - 1, 1)],
          [0, itemHeight * Math.max(count - 1, 1)],
          Extrapolation.CLAMP
        )
      }
    ]
  }));

  return (
    <View pointerEvents="none" style={styles.container}>
      <LinearGradient colors={["rgba(70,240,255,0)", "rgba(70,240,255,0.7)", "rgba(155,92,255,0)"]} style={styles.railGlow} />
      <View style={styles.rail}>
        {Array.from({ length: count }).map((_, index) => (
          <View key={index} style={[styles.node, { top: index * itemHeight + 72 }]} />
        ))}
        <Animated.View style={[styles.elevatorCar, carStyle]}>
          <LinearGradient colors={gradients.bluePurple} style={styles.carCore} />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: spacing.xl,
    top: 154,
    bottom: 96,
    width: 34,
    zIndex: 1
  },
  railGlow: {
    position: "absolute",
    left: 12,
    top: -24,
    bottom: -24,
    width: 10,
    borderRadius: radius.pill,
    opacity: 0.7
  },
  rail: {
    flex: 1,
    alignItems: "center",
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(70,240,255,0.16)",
    backgroundColor: "rgba(255,255,255,0.04)",
    overflow: "hidden"
  },
  node: {
    position: "absolute",
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.accent.electric,
    backgroundColor: colors.background.deep
  },
  elevatorCar: {
    position: "absolute",
    top: 61,
    width: 26,
    height: 38,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.58)",
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center"
  },
  carCore: {
    width: 15,
    height: 24,
    borderRadius: 9
  }
});
