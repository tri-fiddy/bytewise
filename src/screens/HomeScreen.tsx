import { useMemo, useRef } from "react";
import { NativeScrollEvent, NativeSyntheticEvent, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue
} from "react-native-reanimated";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { ElevatorRail } from "@/components/home/ElevatorRail";
import { FloorCard } from "@/components/home/FloorCard";
import { XPHeader } from "@/components/home/XPHeader";
import { getFloorsForProgress } from "@/features/progress/progression";
import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { useProgressStore } from "@/state/progressStore";
import { colors, spacing, typography } from "@/theme";
import { Floor } from "@/types/floor";
import { RootStackParamList } from "@/types/navigation";

const ITEM_HEIGHT = 222;
const AnimatedFlatList = Animated.FlatList<Floor>;

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export function HomeScreen({ navigation }: Props) {
  const scrollY = useSharedValue(0);
  const listRef = useRef<Animated.FlatList<Floor>>(null);
  const progress = useProgressStore();
  const { dailyGoalXp, dailyXp, setCurrentFloor, streak, unlockedAchievementIds, xp } = progress;
  const floorsWithProgress = getFloorsForProgress(progress);
  const towerFloors = useMemo(() => [...floorsWithProgress].reverse(), [floorsWithProgress]);
  const activeIndex = towerFloors.findIndex((floor) => floor.status === "active");

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    }
  });

  const handlePress = (floor: Floor) => {
    if (floor.locked) {
      playHaptic("warning");
      playSoundFx("wrong");
      return;
    }

    playHaptic("softImpact");
    playSoundFx("tap");
    setCurrentFloor(floor.id);
    navigation.navigate("FloorPreview", { floorId: floor.id });
  };

  const settleNearCurrentFloor = (_event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (activeIndex >= 0) {
      listRef.current?.scrollToIndex({
        index: activeIndex,
        viewPosition: 0.42,
        animated: false
      });
    }
  };

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <XPHeader
        achievementCount={unlockedAchievementIds.length}
        dailyGoalXp={dailyGoalXp}
        dailyXp={dailyXp}
        streak={streak}
        xp={xp}
      />
      <ElevatorRail count={towerFloors.length} itemHeight={ITEM_HEIGHT} scrollY={scrollY} />

      <AnimatedFlatList
        ref={listRef}
        data={towerFloors}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <FloorCard floor={item} index={index} itemHeight={ITEM_HEIGHT} scrollY={scrollY} onPress={handlePress} />
        )}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index
        })}
        onContentSizeChange={() => {
          if (activeIndex >= 0) {
            listRef.current?.scrollToIndex({ index: activeIndex, viewPosition: 0.42, animated: false });
          }
        }}
        onMomentumScrollEnd={settleNearCurrentFloor}
        onScroll={onScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={ITEM_HEIGHT}
        snapToAlignment="center"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.towerTop}>
            <Text style={styles.towerKicker}>UPPER LOCKED SECTORS</Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.towerBase}>
            <Text style={styles.baseLabel}>LOBBY</Text>
            <Text style={styles.baseTitle}>Start low. Rise fast.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.midnight
  },
  listContent: {
    paddingTop: 152,
    paddingBottom: 56
  },
  towerTop: {
    height: 76,
    alignItems: "center",
    justifyContent: "center"
  },
  towerKicker: {
    color: colors.text.muted,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  towerBase: {
    marginLeft: 72,
    marginRight: spacing.lg,
    height: 112,
    justifyContent: "center",
    borderTopWidth: 1,
    borderColor: "rgba(255,255,255,0.1)"
  },
  baseLabel: {
    color: colors.accent.emerald,
    fontSize: typography.size.caption,
    fontWeight: "900",
    letterSpacing: 0
  },
  baseTitle: {
    marginTop: 4,
    color: colors.text.primary,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "900",
    letterSpacing: 0
  }
});
