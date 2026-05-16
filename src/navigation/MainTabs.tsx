import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";

import { HomeStack } from "@/navigation/HomeStack";
import { ProfileScreen } from "@/screens/ProfileScreen";
import { TrainingScreen } from "@/screens/TrainingScreen";
import { colors, radius, spacing, typography } from "@/theme";
import type { MainTabParamList } from "@/types/navigation";

const Tab = createBottomTabNavigator<MainTabParamList>();

const tabIcons = {
  HomeTab: "business",
  Training: "barbell",
  Profile: "person-circle"
} as const;

export function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent.electric,
        tabBarInactiveTintColor: colors.text.muted,
        tabBarLabelStyle: {
          fontSize: typography.size.caption,
          fontWeight: "900",
          letterSpacing: 0
        },
        tabBarStyle: {
          display: route.name === "HomeTab" && getFocusedRouteNameFromRoute(route) === "Question" ? "none" : "flex",
          position: "relative",
          height: 76,
          paddingTop: spacing.sm,
          paddingBottom: spacing.sm,
          borderTopWidth: 1,
          borderColor: colors.border.soft,
          backgroundColor: "rgba(7,13,27,0.94)"
        },
        tabBarItemStyle: {
          borderRadius: radius.lg
        },
        tabBarIcon: ({ color, focused, size }) => (
          <Ionicons color={color} name={focused ? tabIcons[route.name] : `${tabIcons[route.name]}-outline`} size={size} />
        )
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ tabBarLabel: "Home" }} />
      <Tab.Screen name="Training" component={TrainingScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
