import { Room } from "@/types/room";

const baseRoomsByFloor: Record<string, Omit<Room, "floorId">[]> = {
  orientation: [
    {
      id: "orientation-lobby",
      roomNumber: 1,
      title: "Tower Lobby",
      subtitle: "Learn the challenge rhythm.",
      objective: "Answer fast, read feedback, and earn your first clean completion.",
      status: "complete",
      progress: 1,
      xpReward: 35,
      estimatedDuration: "3 min",
      challengeCount: 4,
      difficulty: "Primer",
      accent: "emerald"
    },
    {
      id: "orientation-controls",
      roomNumber: 2,
      title: "Control Deck",
      subtitle: "Tap through choices with intent.",
      objective: "Practice multiple choice loops and recognize correct feedback states.",
      status: "complete",
      progress: 1,
      xpReward: 40,
      estimatedDuration: "3 min",
      challengeCount: 5,
      difficulty: "Primer",
      accent: "blue"
    },
    {
      id: "orientation-ascender",
      roomNumber: 3,
      title: "First Ascent",
      subtitle: "Finish the first tower sequence.",
      objective: "Chain a short streak and unlock the next floor preview.",
      status: "complete",
      progress: 1,
      xpReward: 45,
      estimatedDuration: "4 min",
      challengeCount: 5,
      difficulty: "Core",
      accent: "gold"
    }
  ],
  syntax: [
    {
      id: "syntax-signals",
      roomNumber: 1,
      title: "Signal Words",
      subtitle: "Spot the moving pieces in a statement.",
      objective: "Distinguish values, names, and operators in compact examples.",
      status: "complete",
      progress: 1,
      xpReward: 35,
      estimatedDuration: "4 min",
      challengeCount: 5,
      difficulty: "Primer",
      accent: "emerald"
    },
    {
      id: "syntax-variables",
      roomNumber: 2,
      title: "Variable Vault",
      subtitle: "Store meaning and retrieve it later.",
      objective: "Predict how assigned values move through expressions.",
      status: "active",
      progress: 0.68,
      xpReward: 45,
      estimatedDuration: "5 min",
      challengeCount: 7,
      difficulty: "Core",
      accent: "blue"
    },
    {
      id: "syntax-expressions",
      roomNumber: 3,
      title: "Expression Lab",
      subtitle: "Combine tokens into behavior.",
      objective: "Choose the expression that produces a target result.",
      status: "available",
      progress: 0,
      xpReward: 50,
      estimatedDuration: "5 min",
      challengeCount: 7,
      difficulty: "Core",
      accent: "purple"
    },
    {
      id: "syntax-branches",
      roomNumber: 4,
      title: "Branch Gate",
      subtitle: "Route code through conditions.",
      objective: "Predict which branch opens for a given input.",
      status: "available",
      progress: 0,
      xpReward: 55,
      estimatedDuration: "6 min",
      challengeCount: 8,
      difficulty: "Stretch",
      accent: "gold"
    },
    {
      id: "syntax-boss",
      roomNumber: 5,
      title: "Syntax Core",
      subtitle: "A short boss room for the whole floor.",
      objective: "Beat a mixed set of syntax challenges with minimal misses.",
      status: "locked",
      progress: 0,
      xpReward: 75,
      estimatedDuration: "7 min",
      challengeCount: 10,
      difficulty: "Boss",
      accent: "purple"
    }
  ],
  foundations: [
    {
      id: "foundations-functions",
      roomNumber: 1,
      title: "Function Forge",
      subtitle: "Turn inputs into outputs.",
      objective: "Trace arguments through a function body.",
      status: "active",
      progress: 0.22,
      xpReward: 45,
      estimatedDuration: "6 min",
      challengeCount: 7,
      difficulty: "Core",
      accent: "purple"
    },
    {
      id: "foundations-state",
      roomNumber: 2,
      title: "State Chamber",
      subtitle: "Watch values change over time.",
      objective: "Identify exactly when state mutates.",
      status: "available",
      progress: 0,
      xpReward: 55,
      estimatedDuration: "7 min",
      challengeCount: 8,
      difficulty: "Stretch",
      accent: "blue"
    },
    {
      id: "foundations-compose",
      roomNumber: 3,
      title: "Composer",
      subtitle: "Link small behaviors together.",
      objective: "Combine functions without losing the data trail.",
      status: "locked",
      progress: 0,
      xpReward: 70,
      estimatedDuration: "8 min",
      challengeCount: 9,
      difficulty: "Boss",
      accent: "emerald"
    }
  ]
};

const fallbackRooms: Omit<Room, "floorId">[] = [
  {
    id: "locked-survey",
    roomNumber: 1,
    title: "Sector Survey",
    subtitle: "Preview the next learning zone.",
    objective: "This room unlocks when the prior floor is complete.",
    status: "locked",
    progress: 0,
    xpReward: 50,
    estimatedDuration: "5 min",
    challengeCount: 6,
    difficulty: "Primer",
    accent: "blue"
  },
  {
    id: "locked-core",
    roomNumber: 2,
    title: "Core Array",
    subtitle: "A future challenge sequence.",
    objective: "Complete earlier floors to power this room.",
    status: "locked",
    progress: 0,
    xpReward: 70,
    estimatedDuration: "8 min",
    challengeCount: 8,
    difficulty: "Core",
    accent: "purple"
  }
];

export function getRoomsForFloor(floorId: string): Room[] {
  const rooms = baseRoomsByFloor[floorId] ?? fallbackRooms;

  return rooms.map((room) => ({
    ...room,
    id: room.id.includes(floorId) ? room.id : `${floorId}-${room.id}`,
    floorId
  }));
}
