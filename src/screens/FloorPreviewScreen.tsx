import { ScrollView, StyleSheet, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { EnterFloorButton } from "@/components/floor/EnterFloorButton";
import { FloorHero } from "@/components/floor/FloorHero";
import { LearningObjectives } from "@/components/floor/LearningObjectives";
import { ProgressStats } from "@/components/floor/ProgressStats";
import { getFloorForProgress } from "@/features/progress/progression";
import { useProgressStore } from "@/state/progressStore";
import { colors } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "FloorPreview">;

export function FloorPreviewScreen({ route, navigation }: Props) {
  const progress = useProgressStore();
  const floor = getFloorForProgress(route.params.floorId, progress);

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <FloorHero floor={floor} onBack={() => navigation.goBack()} />
        <ProgressStats floor={floor} />
        <LearningObjectives objectives={floor.objectives} />
        <EnterFloorButton
          disabled={floor.locked}
          onPress={() => navigation.navigate("Rooms", { floorId: floor.id })}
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
