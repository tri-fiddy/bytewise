import { Platform } from "react-native";

export const shadows = {
  glowBlue: Platform.select({
    ios: {
      shadowColor: "#38bdf8",
      shadowOpacity: 0.32,
      shadowRadius: 24,
      shadowOffset: { width: 0, height: 14 }
    },
    default: { elevation: 12 }
  }),
  glowPurple: Platform.select({
    ios: {
      shadowColor: "#9b5cff",
      shadowOpacity: 0.34,
      shadowRadius: 28,
      shadowOffset: { width: 0, height: 16 }
    },
    default: { elevation: 14 }
  }),
  glowGold: Platform.select({
    ios: {
      shadowColor: "#ffd36a",
      shadowOpacity: 0.36,
      shadowRadius: 28,
      shadowOffset: { width: 0, height: 16 }
    },
    default: { elevation: 14 }
  }),
  card: Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOpacity: 0.34,
      shadowRadius: 22,
      shadowOffset: { width: 0, height: 14 }
    },
    default: { elevation: 8 }
  })
} as const;
