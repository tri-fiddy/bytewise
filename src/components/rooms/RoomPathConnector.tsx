import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedStyle
} from "react-native-reanimated";

import { colors, gradients, radius } from "@/theme";

type Props = {
  index: number;
  cardWidth: number;
  scrollX: SharedValue<number>;
};

export function RoomPathConnector({ index, cardWidth, scrollX }: Props) {
  const animatedStyle = useAnimatedStyle(() => {
    const focus = interpolate(
      Math.abs(scrollX.value - index * cardWidth),
      [0, cardWidth],
      [1, 0.35]
    );

    return {
      opacity: focus,
      transform: [{ scaleX: 0.86 + focus * 0.14 }]
    };
  });

  return (
    <Animated.View pointerEvents="none" style={[styles.wrap, animatedStyle]}>
      <View style={styles.node} />
      <LinearGradient colors={gradients.bluePurple} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.line} />
      <View style={styles.node} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 28,
    right: 28,
    top: 72,
    height: 18,
    flexDirection: "row",
    alignItems: "center",
    zIndex: 0
  },
  line: {
    flex: 1,
    height: 4,
    borderRadius: radius.pill,
    opacity: 0.72
  },
  node: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.accent.electric,
    backgroundColor: colors.background.deep
  }
});
