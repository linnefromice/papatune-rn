import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, DailyLog } from '../types';

const KEYS = {
  PROFILE: '@papatune_profile',
  DAILY_LOG_PREFIX: '@papatune_daily_',
} as const;

function dailyKey(date: string): string {
  return `${KEYS.DAILY_LOG_PREFIX}${date}`;
}

function createEmptyLog(date: string): DailyLog {
  return {
    date,
    planMode: 'A',
    chaosEvents: [],
    completedTasks: [],
  };
}

// --- Profile ---

export async function getProfile(): Promise<UserProfile | null> {
  try {
    const json = await AsyncStorage.getItem(KEYS.PROFILE);
    return json ? JSON.parse(json) : null;
  } catch (e) {
    console.error('[Storage] Failed to read profile:', e);
    return null;
  }
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('[Storage] Failed to save profile:', e);
    throw e;
  }
}

// --- Daily Log ---

export async function getDailyLog(date: string): Promise<DailyLog> {
  try {
    const json = await AsyncStorage.getItem(dailyKey(date));
    return json ? JSON.parse(json) : createEmptyLog(date);
  } catch (e) {
    console.error('[Storage] Failed to read daily log:', e);
    return createEmptyLog(date);
  }
}

export async function saveDailyLog(log: DailyLog): Promise<void> {
  try {
    await AsyncStorage.setItem(dailyKey(log.date), JSON.stringify(log));
  } catch (e) {
    console.error('[Storage] Failed to save daily log:', e);
    throw e;
  }
}

export async function getDailyLogs(dates: string[]): Promise<DailyLog[]> {
  try {
    const keys = dates.map(dailyKey);
    const pairs = await AsyncStorage.multiGet(keys);
    return pairs.map(([key, json], i) => {
      if (json) {
        try {
          return JSON.parse(json);
        } catch {
          return createEmptyLog(dates[i]);
        }
      }
      return createEmptyLog(dates[i]);
    });
  } catch (e) {
    console.error('[Storage] Failed to read daily logs:', e);
    return dates.map(createEmptyLog);
  }
}

// --- Dev ---

export async function clearAll(): Promise<void> {
  await AsyncStorage.clear();
}
