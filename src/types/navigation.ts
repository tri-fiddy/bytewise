export type HomeStackParamList = {
  Home: undefined;
  FloorPreview: { floorId: string };
  Rooms: { floorId: string };
  RoomPreview: { roomId: string; floorId: string };
  Question: { roomId: string; floorId: string };
};

export type RootStackParamList = HomeStackParamList;

export type MainTabParamList = {
  HomeTab: undefined;
  Training: undefined;
  Profile: undefined;
};
