import * as FileSystem from "expo-file-system/legacy";

export type StreakRecord = {
  streak: number;
  lastLearningDate?: string;
};

export type StreakRepository = {
  getStreak: (userId: string) => Promise<StreakRecord | null>;
  saveStreak: (userId: string, record: StreakRecord) => Promise<void>;
};

export const GUEST_USER_ID = "guest-demo";

const STORAGE_PREFIX = "bytewise:streak:";
const FILE_NAME = "bytewise-streaks.json";
const memoryRecords = new Map<string, StreakRecord>();

type BrowserStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
};

function getBrowserStorage() {
  try {
    return (globalThis as { localStorage?: BrowserStorage }).localStorage;
  } catch {
    return undefined;
  }
}

function getStorageKey(userId: string) {
  return `${STORAGE_PREFIX}${userId}`;
}

function getFileUri() {
  return FileSystem.documentDirectory ? `${FileSystem.documentDirectory}${FILE_NAME}` : undefined;
}

async function readFileRecords() {
  const fileUri = getFileUri();

  if (!fileUri) {
    return {};
  }

  try {
    const info = await FileSystem.getInfoAsync(fileUri);

    if (!info.exists) {
      return {};
    }

    return JSON.parse(await FileSystem.readAsStringAsync(fileUri)) as Record<string, StreakRecord>;
  } catch {
    return {};
  }
}

async function writeFileRecords(records: Record<string, StreakRecord>) {
  const fileUri = getFileUri();

  if (!fileUri) {
    return;
  }

  await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(records));
}

export const localStreakRepository: StreakRepository = {
  async getStreak(userId) {
    const key = getStorageKey(userId);
    const storage = getBrowserStorage();
    const rawRecord = storage?.getItem(key);

    if (!rawRecord) {
      const fileRecord = (await readFileRecords())[userId];
      return fileRecord ?? memoryRecords.get(userId) ?? null;
    }

    try {
      const parsed = JSON.parse(rawRecord) as StreakRecord;
      return {
        streak: Number.isFinite(parsed.streak) ? parsed.streak : 0,
        lastLearningDate: parsed.lastLearningDate
      };
    } catch {
      return memoryRecords.get(userId) ?? null;
    }
  },

  async saveStreak(userId, record) {
    const safeRecord = {
      streak: Math.max(0, Math.floor(record.streak)),
      lastLearningDate: record.lastLearningDate
    };

    memoryRecords.set(userId, safeRecord);
    getBrowserStorage()?.setItem(getStorageKey(userId), JSON.stringify(safeRecord));

    const fileRecords = await readFileRecords();
    await writeFileRecords({
      ...fileRecords,
      [userId]: safeRecord
    });
  }
};
