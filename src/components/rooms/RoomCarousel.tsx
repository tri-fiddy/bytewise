import { memo, useCallback, useEffect, useMemo, useRef } from "react";
import { NativeScrollEvent, NativeSyntheticEvent, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue
} from "react-native-reanimated";

import { RoomCard } from "@/components/rooms/RoomCard";
import { RoomPathConnector } from "@/components/rooms/RoomPathConnector";
import { colors, spacing, typography } from "@/theme";
import { Room } from "@/types/room";

const AnimatedFlatList = Animated.FlatList<Room>;
const keyExtractor = (item: Room) => item.id;

type Props = {
  rooms: Room[];
  onPressRoom: (room: Room) => void;
};

export const RoomCarousel = memo(function RoomCarousel({ rooms, onPressRoom }: Props) {
  const { width } = useWindowDimensions();
  const scrollX = useSharedValue(0);
  const listRef = useRef<Animated.FlatList<Room>>(null);
  const initialScrollHandledRef = useRef(false);
  const cardWidth = Math.min(width * 0.78, 340);
  const sidePadding = (width - cardWidth) / 2;
  const initialRoomIndex = useMemo(() => {
    const index = rooms.findIndex((room) => room.status === "active");
    if (index >= 0) {
      return index;
    }

    const lastUnlockedIndex = rooms.findLastIndex((room) => room.status !== "locked");
    return Math.max(0, lastUnlockedIndex);
  }, [rooms]);

  useEffect(() => {
    initialScrollHandledRef.current = false;
  }, [cardWidth, initialRoomIndex]);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    }
  });
  const contentStyle = useMemo(() => [styles.content, { paddingLeft: sidePadding, paddingRight: sidePadding }], [sidePadding]);
  const renderRoom = useCallback(({ item, index }: { item: Room; index: number }) => (
    <RoomCard room={item} index={index} cardWidth={cardWidth} scrollX={scrollX} onPress={onPressRoom} />
  ), [cardWidth, onPressRoom, scrollX]);
  const connectors = useMemo(() => rooms.slice(0, -1).map((room, index) => (
    <RoomPathConnector key={`${room.id}-connector`} index={index} cardWidth={cardWidth} scrollX={scrollX} />
  )), [cardWidth, rooms, scrollX]);
  const getItemLayout = useCallback((_: ArrayLike<Room> | null | undefined, index: number) => ({
    length: cardWidth,
    offset: cardWidth * index,
    index
  }), [cardWidth]);
  const scrollToInitialRoom = useCallback(() => {
    if (initialScrollHandledRef.current || rooms.length === 0) {
      return;
    }

    initialScrollHandledRef.current = true;
    listRef.current?.scrollToOffset({ offset: initialRoomIndex * cardWidth, animated: false });
  }, [cardWidth, initialRoomIndex, rooms.length]);
  const settleToNearestRoom = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (rooms.length === 0) {
      return;
    }

    const nearestIndex = Math.max(0, Math.min(rooms.length - 1, Math.round(event.nativeEvent.contentOffset.x / cardWidth)));
    listRef.current?.scrollToOffset({ offset: nearestIndex * cardWidth, animated: true });
  }, [cardWidth, rooms.length]);
  const snapOffsets = useMemo(() => rooms.map((_, index) => index * cardWidth), [cardWidth, rooms]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>Rooms</Text>
      <Text style={styles.subheading}>Swipe the hallway. Focused rooms come alive.</Text>

      <View style={styles.carouselWrap}>
        {connectors}

        <AnimatedFlatList
          ref={listRef}
          data={rooms}
          horizontal
          keyExtractor={keyExtractor}
          renderItem={renderRoom}
          getItemLayout={getItemLayout}
          initialScrollIndex={initialRoomIndex}
          onContentSizeChange={scrollToInitialRoom}
          onMomentumScrollEnd={settleToNearestRoom}
          onScrollEndDrag={settleToNearestRoom}
          onScroll={onScroll}
          scrollEventThrottle={16}
          decelerationRate="fast"
          disableIntervalMomentum
          snapToOffsets={snapOffsets}
          snapToAlignment="start"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={contentStyle}
          initialNumToRender={3}
          maxToRenderPerBatch={3}
          removeClippedSubviews
          updateCellsBatchingPeriod={32}
          windowSize={5}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    marginTop: spacing.xl
  },
  heading: {
    marginHorizontal: spacing.lg,
    color: colors.text.primary,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "900",
    letterSpacing: 0
  },
  subheading: {
    marginHorizontal: spacing.lg,
    marginTop: 3,
    color: colors.text.muted,
    fontSize: typography.size.label,
    lineHeight: 18,
    fontWeight: "700",
    letterSpacing: 0
  },
  carouselWrap: {
    marginTop: spacing.lg,
    height: 456
  },
  content: {
    alignItems: "center"
  }
});
