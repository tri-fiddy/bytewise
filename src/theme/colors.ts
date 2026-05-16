export const colors = {
  background: {
    midnight: "#050816",
    deep: "#08111f",
    panel: "#0c1528",
    elevated: "#111d35"
  },
  text: {
    primary: "#f4f8ff",
    secondary: "#aebbd2",
    muted: "#6f7f9c",
    inverse: "#06111f"
  },
  accent: {
    blue: "#38bdf8",
    electric: "#46f0ff",
    purple: "#9b5cff",
    violet: "#6d5dfc",
    emerald: "#35f2a4",
    gold: "#ffd36a",
    danger: "#ff5d7d"
  },
  border: {
    soft: "rgba(255,255,255,0.12)",
    bright: "rgba(70,240,255,0.42)",
    locked: "rgba(174,187,210,0.12)"
  },
  overlay: {
    glass: "rgba(255,255,255,0.08)",
    veil: "rgba(5,8,22,0.64)"
  }
} as const;

export const gradients = {
  appBackground: ["#050816", "#081a33", "#120f2f"] as const,
  panel: ["rgba(22,35,62,0.96)", "rgba(10,18,35,0.94)"] as const,
  activeCard: ["rgba(36,84,133,0.96)", "rgba(53,32,104,0.96)", "rgba(11,24,45,0.98)"] as const,
  unlockedCard: ["rgba(20,39,72,0.96)", "rgba(18,25,50,0.98)"] as const,
  lockedCard: ["rgba(24,31,48,0.88)", "rgba(8,13,24,0.96)"] as const,
  emerald: ["#35f2a4", "#38bdf8"] as const,
  bluePurple: ["#46f0ff", "#9b5cff"] as const,
  gold: ["#ffd36a", "#ff8f70"] as const
} as const;
