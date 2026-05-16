import { StyleSheet, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { getRoomsForProgress } from "@/features/progress/progression";
import { QuestionEngine } from "@/features/questions/QuestionEngine";
import { getQuestionsForRoom } from "@/features/questions/questions.mock";
import { useProgressStore } from "@/state/progressStore";
import { colors } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Question">;

export function QuestionScreen({ route, navigation }: Props) {
  const progress = useProgressStore();
  const rooms = getRoomsForProgress(route.params.floorId, progress);
  const room = rooms.find((item) => item.id === route.params.roomId) ?? rooms[0];
  const questions = getQuestionsForRoom(room.id);

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <QuestionEngine questions={questions} room={room} onExit={() => navigation.navigate("Rooms", { floorId: route.params.floorId })} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  }
});
