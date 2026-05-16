import { useMemo, useRef } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue
} from "react-native-reanimated";

import { RoomCard } from "@/components/rooms/RoomCard";
import { RoomPathConnector } from "@/components/rooms/RoomPathConnector";
import { colors, spacing, typography } from "@/theme";
import { Room } from "@/types/room";

const { width } = Dimensions.get("window");
const CARD_WIDTH = Math.min(width * 0.78, 340);
const SIDE_PADDING = (width - CARD_WIDTH) / 2;
const AnimatedFlatList = Animated.FlatList<Room>;

type Props = {
  rooms: Room[];
  onPressRoom: (room: Room) => void;
};

export function RoomCarousel({ rooms, onPressRoom }: Props) {
  const scrollX = useSharedValue(0);
  const listRef = useRef<Animated.FlatList<Room>>(null);
  const activeIndex = useMemo(() => {
    const index = rooms.findIndex((room) => room.status === "active");
    return index >= 0 ? index : 0;
  }, [rooms]);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    }
  });

  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>Rooms</Text>
      <Text style={styles.subheading}>Swipe the hallway. Focused rooms come alive.</Text>

      <View style={styles.carouselWrap}>
        {rooms.map((room, index) => (
          index < rooms.length - 1 ? (
            <RoomPathConnector key={`${room.id}-connector`} index={index} cardWidth={CARD_WIDTH} scrollX={scrollX} />
          ) : null
        ))}

        <AnimatedFlatList
          ref={listRef}
          data={rooms}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <RoomCard room={item} index={index} cardWidth={CARD_WIDTH} scrollX={scrollX} onPress={onPressRoom} />
          )}
          getItemLayout={(_, index) => ({
            length: CARD_WIDTH,
            offset: CARD_WIDTH * index,
            index
          })}
          onContentSizeChange={() => {
            listRef.current?.scrollToIndex({ index: activeIndex, viewPosition: 0.5, animated: false });
          }}
          onScroll={onScroll}
          scrollEventThrottle={16}
          decelerationRate="fast"
          snapToInterval={CARD_WIDTH}
          snapToAlignment="start"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.content}
        />
      </View>
    </View>
  );
}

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
    paddingLeft: SIDE_PADDING,
    paddingRight: SIDE_PADDING,
    alignItems: "center"
  }
});
