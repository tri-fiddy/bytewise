import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import type { NavigationAction } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { ExitLessonConfirmation } from "@/components/lesson/ExitLessonConfirmation";
import { getRoomsForProgress } from "@/features/progress/progression";
import { QuestionEngine } from "@/features/questions/QuestionEngine";
import { getQuestionsForRoom } from "@/features/questions/questions.mock";
import { useProgressSnapshot } from "@/hooks/useProgressSnapshot";
import { colors } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Question">;

export function QuestionScreen({ route, navigation }: Props) {
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);
  const [pendingAction, setPendingAction] = useState<NavigationAction | undefined>();
  const [lessonComplete, setLessonComplete] = useState(false);
  const exitConfirmedRef = useRef(false);
  const progress = useProgressSnapshot();
  const rooms = useMemo(() => getRoomsForProgress(route.params.floorId, progress), [progress, route.params.floorId]);
  const room = useMemo(() => rooms.find((item) => item.id === route.params.roomId) ?? rooms[0], [rooms, route.params.roomId]);
  const questions = useMemo(() => getQuestionsForRoom(room.id), [room.id]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (event) => {
      if (lessonComplete || exitConfirmedRef.current) {
        return;
      }

      event.preventDefault();
      setPendingAction(event.data.action);
      setShowExitConfirmation(true);
    });

    return unsubscribe;
  }, [lessonComplete, navigation]);

  const returnToRooms = useCallback(() => {
    navigation.navigate("Rooms", { floorId: route.params.floorId });
  }, [navigation, route.params.floorId]);

  const requestExit = useCallback(() => {
    setPendingAction(undefined);
    setShowExitConfirmation(true);
  }, []);

  const confirmExit = useCallback(() => {
    exitConfirmedRef.current = true;
    setShowExitConfirmation(false);

    if (pendingAction) {
      navigation.dispatch(pendingAction);
      return;
    }

    returnToRooms();
  }, [navigation, pendingAction, returnToRooms]);

  const handleLessonComplete = useCallback(() => {
    setLessonComplete(true);
  }, []);

  const handleCancelExit = useCallback(() => {
    setShowExitConfirmation(false);
  }, []);

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <QuestionEngine
        questions={questions}
        room={room}
        onComplete={handleLessonComplete}
        onExit={returnToRooms}
        onRequestExit={requestExit}
      />
      <ExitLessonConfirmation
        visible={showExitConfirmation}
        onCancel={handleCancelExit}
        onConfirm={confirmExit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  }
});
