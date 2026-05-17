import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming
} from "react-native-reanimated";

import { colors, radius } from "@/theme";

type Props = {
  progress: number;
  locked?: boolean;
  active?: boolean;
};

export function FloorProgressIndicator({ progress, locked, active }: Props) {
  const progressStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: withTiming(progress, { duration: 450 }) }]
  }), [progress]);

  return (
    <View style={[styles.track, locked && styles.lockedTrack]}>
      <Animated.View
        style={[
          styles.fill,
          active && styles.activeFill,
          locked && styles.lockedFill,
          progressStyle
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    overflow: "hidden",
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.1)"
  },
  lockedTrack: {
    backgroundColor: "rgba(255,255,255,0.06)"
  },
  fill: {
    width: "100%",
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.accent.emerald,
    transformOrigin: "left"
  },
  activeFill: {
    backgroundColor: colors.accent.electric
  },
  lockedFill: {
    backgroundColor: colors.text.muted
  }
});
