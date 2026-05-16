export type RootStackParamList = {
  Home: undefined;
  FloorPreview: { floorId: string };
  Rooms: { floorId: string };
  RoomPreview: { roomId: string; floorId: string };
  Question: { roomId: string; floorId: string };
};
