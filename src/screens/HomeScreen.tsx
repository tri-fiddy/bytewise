import { useCallback, useMemo, useRef } from "react";
import { NativeScrollEvent, NativeSyntheticEvent, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue
} from "react-native-reanimated";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useShallow } from "zustand/react/shallow";

import { AmbientBackground } from "@/components/home/AmbientBackground";
import { ElevatorRail } from "@/components/home/ElevatorRail";
import { FloorCard } from "@/components/home/FloorCard";
import { XPHeader } from "@/components/home/XPHeader";
import { getFloorsForProgress } from "@/features/progress/progression";
import { useProgressSnapshot } from "@/hooks/useProgressSnapshot";
import { playHaptic } from "@/services/haptics";
import { playSoundFx } from "@/services/soundFx";
import { useProgressStore } from "@/state/progressStore";
import { colors, spacing, typography } from "@/theme";
import { Floor } from "@/types/floor";
import { RootStackParamList } from "@/types/navigation";

const ITEM_HEIGHT = 222;
const AnimatedFlatList = Animated.FlatList<Floor>;
const keyExtractor = (item: Floor) => item.id;
const getFloorItemLayout = (_: ArrayLike<Floor> | null | undefined, index: number) => ({
  length: ITEM_HEIGHT,
  offset: ITEM_HEIGHT * index,
  index
});

function TowerTop() {
  return (
    <View style={styles.towerTop}>
      <Text style={styles.towerKicker}>UPPER LOCKED SECTORS</Text>
    </View>
  );
}

function TowerBase() {
  return (
    <View style={styles.towerBase}>
      <Text style={styles.baseLabel}>LOBBY</Text>
      <Text style={styles.baseTitle}>Start low. Rise fast.</Text>
    </View>
  );
}

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export function HomeScreen({ navigation }: Props) {
  const scrollY = useSharedValue(0);
  const maxScrollY = useSharedValue(1);
  const listRef = useRef<Animated.FlatList<Floor>>(null);
  const progress = useProgressSnapshot();
  const { achievementCount, dailyGoalXp, dailyXp, streak, xp } = useProgressStore(
    useShallow((state) => ({
      achievementCount: state.unlockedAchievementIds.length,
      dailyGoalXp: state.dailyGoalXp,
      dailyXp: state.dailyXp,
      streak: state.streak,
      xp: state.xp
    }))
  );
  const setCurrentFloor = useProgressStore((state) => state.setCurrentFloor);
  const floorsWithProgress = useMemo(() => getFloorsForProgress(progress), [progress]);
  const towerFloors = useMemo(() => [...floorsWithProgress].reverse(), [floorsWithProgress]);
  const activeIndex = useMemo(() => towerFloors.findIndex((floor) => floor.status === "active"), [towerFloors]);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
      maxScrollY.value = Math.max(event.contentSize.height - event.layoutMeasurement.height, 1);
    }
  });

  const handlePress = useCallback((floor: Floor) => {
    if (floor.locked) {
      playHaptic("warning");
      playSoundFx("wrong");
      return;
    }

    playHaptic("softImpact");
    playSoundFx("tap");
    setCurrentFloor(floor.id);
    navigation.navigate("FloorPreview", { floorId: floor.id });
  }, [navigation, setCurrentFloor]);

  const renderFloor = useCallback(({ item, index }: { item: Floor; index: number }) => (
    <FloorCard floor={item} index={index} itemHeight={ITEM_HEIGHT} scrollY={scrollY} onPress={handlePress} />
  ), [handlePress, scrollY]);

  const settleNearCurrentFloor = useCallback((_event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (activeIndex >= 0) {
      listRef.current?.scrollToIndex({
        index: activeIndex,
        viewPosition: 0.42,
        animated: false
      });
    }
  }, [activeIndex]);

  const scrollToActiveFloor = useCallback(() => {
    if (activeIndex >= 0) {
      listRef.current?.scrollToIndex({ index: activeIndex, viewPosition: 0.42, animated: false });
    }
  }, [activeIndex]);

  return (
    <View style={styles.screen}>
      <AmbientBackground />
      <XPHeader
        achievementCount={achievementCount}
        dailyGoalXp={dailyGoalXp}
        dailyXp={dailyXp}
        streak={streak}
        xp={xp}
      />
      <ElevatorRail count={towerFloors.length} maxScrollY={maxScrollY} scrollY={scrollY} />

      <AnimatedFlatList
        ref={listRef}
        data={towerFloors}
        keyExtractor={keyExtractor}
        renderItem={renderFloor}
        getItemLayout={getFloorItemLayout}
        onContentSizeChange={scrollToActiveFloor}
        onMomentumScrollEnd={settleNearCurrentFloor}
        onScroll={onScroll}
        scrollEventThrottle={16}
        initialNumToRender={5}
        maxToRenderPerBatch={4}
        removeClippedSubviews
        updateCellsBatchingPeriod={32}
        windowSize={7}
        decelerationRate="fast"
        snapToInterval={ITEM_HEIGHT}
        snapToAlignment="center"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={TowerTop}
        ListFooterComponent={TowerBase}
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
