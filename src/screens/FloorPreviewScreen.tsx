import { ScrollView, StyleSheet, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { EnterFloorButton } from "@/components/floor/EnterFloorButton";
import { FloorHero } from "@/components/floor/FloorHero";
import { LearningObjectives } from "@/components/floor/LearningObjectives";
import { ProgressStats } from "@/components/floor/ProgressStats";
import { floors } from "@/features/home/floors.mock";
import { colors } from "@/theme";
import { RootStackParamList } from "@/types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "FloorPreview">;

export function FloorPreviewScreen({ route, navigation }: Props) {
  const floor = floors.find((item) => item.id === route.params.floorId) ?? floors[0];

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
