import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Emotion {
  id: string;
  name: string;
  emoji: string;
}

export interface SubEmotion {
  id: string;
  name: string;
  emoji: string;
}

export interface MoodEntry {
  id: string;
  date: string;
  emotion: Emotion;
  subEmotions?: SubEmotion[];
  journal?: string;
}

const MOOD_ENTRIES_KEY = '@mood_entries';

export class StorageService {
  static async getMoodEntries(): Promise<MoodEntry[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(MOOD_ENTRIES_KEY);
      if (jsonValue != null) {
        const entries: MoodEntry[] = JSON.parse(jsonValue);
        // Sort by date descending (newest first)
        return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      }
      return [];
    } catch (error) {
      console.error('Error getting mood entries:', error);
      return [];
    }
  }

  static async getMoodEntryById(id: string): Promise<MoodEntry | null> {
    try {
      const entries = await this.getMoodEntries();
      return entries.find(entry => entry.id === id) || null;
    } catch (error) {
      console.error('Error getting mood entry by id:', error);
      return null;
    }
  }

  static async saveMoodEntry(entry: MoodEntry): Promise<void> {
    try {
      const entries = await this.getMoodEntries();
      const existingIndex = entries.findIndex(e => e.id === entry.id);

      if (existingIndex >= 0) {
        entries[existingIndex] = entry;
      } else {
        entries.push(entry);
      }

      const jsonValue = JSON.stringify(entries);
      await AsyncStorage.setItem(MOOD_ENTRIES_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving mood entry:', error);
      throw error;
    }
  }

  static async deleteMoodEntry(id: string): Promise<void> {
    try {
      const entries = await this.getMoodEntries();
      const filteredEntries = entries.filter(entry => entry.id !== id);
      const jsonValue = JSON.stringify(filteredEntries);
      await AsyncStorage.setItem(MOOD_ENTRIES_KEY, jsonValue);
    } catch (error) {
      console.error('Error deleting mood entry:', error);
      throw error;
    }
  }

  static async clearAllMoodEntries(): Promise<void> {
    try {
      await AsyncStorage.removeItem(MOOD_ENTRIES_KEY);
    } catch (error) {
      console.error('Error clearing mood entries:', error);
      throw error;
    }
  }
}
