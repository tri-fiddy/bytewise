import { Platform, Vibration } from "react-native";
import * as Haptics from "expo-haptics";

type HapticCue = "selection" | "success" | "warning" | "error" | "softImpact";

export function playHaptic(cue: HapticCue) {
  if (Platform.OS === "web") {
    return;
  }

  const fallback = () => {
    Vibration.vibrate(cue === "error" ? [0, 35, 30, 35] : 28);
  };

  try {
    switch (cue) {
      case "selection":
        void Haptics.selectionAsync().catch(fallback);
        break;
      case "success":
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(fallback);
        break;
      case "warning":
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(fallback);
        break;
      case "error":
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(fallback);
        break;
      case "softImpact":
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(fallback);
        break;
    }
  } catch {
    fallback();
  }
}
