import { useCallback, useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { EnterFloorButton } from "@/components/floor/EnterFloorButton";
import { FloorHero } from "@/components/floor/FloorHero";
import { LearningObjectives } from "@/components/floor/LearningObjectives";
import { ProgressStats } from "@/components/floor/ProgressStats";
import { getFloorForProgress } from "@/features/progress/progression";
import { useProgressSnapshot } from "@/hooks/useProgressSnapshot";
import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { colors } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "FloorPreview">;

export function FloorPreviewScreen({ route, navigation }: Props) {
  const progress = useProgressSnapshot();
  const floor = useMemo(() => getFloorForProgress(route.params.floorId, progress), [progress, route.params.floorId]);
  const handleBack = useCallback(() => {
    playHaptic("selection");
    playSoundFx("tap");
    navigation.reset({
      index: 0,
      routes: [{ name: "Home" }]
    });
  }, [navigation]);
  const handleEnterFloor = useCallback(() => {
    navigation.navigate("Rooms", { floorId: floor.id });
  }, [floor.id, navigation]);

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <FloorHero floor={floor} onBack={handleBack} />
        <ProgressStats floor={floor} />
        <LearningObjectives objectives={floor.objectives} />
        <EnterFloorButton
          disabled={floor.locked}
          onPress={handleEnterFloor}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  },
  content: {
    paddingTop: 56
  }
});
