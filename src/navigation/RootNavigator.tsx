import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { FloorPreviewScreen } from "@/screens/FloorPreviewScreen";
import { HomeScreen } from "@/screens/HomeScreen";
import { QuestionScreen } from "@/screens/QuestionScreen";
import { RoomPreviewScreen } from "@/screens/RoomPreviewScreen";
import { RoomsScreen } from "@/screens/RoomsScreen";
import { colors } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background.midnight },
        animation: "fade_from_bottom"
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="FloorPreview" component={FloorPreviewScreen} />
      <Stack.Screen name="Rooms" component={RoomsScreen} />
      <Stack.Screen name="RoomPreview" component={RoomPreviewScreen} />
      <Stack.Screen name="Question" component={QuestionScreen} />
    </Stack.Navigator>
  );
}
