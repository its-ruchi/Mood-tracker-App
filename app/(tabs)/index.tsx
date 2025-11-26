import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import ResponsiveScreen from '@/components/responsive-screen';
import { ThemedText } from '@/components/themed-text';
import * as responsive from '@/constants/responsive';
import { Fonts } from '@/constants/theme';
import { boxShadow } from '@/constants/web-shadows';
import { MoodEntry, StorageService } from '@/services/storage';

// Quote mappings by emotion
const emotionQuotes: Record<string, { text: string; emoji: string }[]> = {
  happy: [
    { text: 'Even on cloudy days, the sun is still there ☀️', emoji: '☀️' },
    { text: 'Your smile brightens the world around you 🌟', emoji: '🌟' },
    { text: 'Keep spreading that positive energy ✨', emoji: '✨' },
  ],
  sad: [
    { text: 'Growth is uncomfortable, but worth it 🌱', emoji: '🌱' },
    { text: 'Every storm passes, sunshine returns 🌈', emoji: '🌈' },
    { text: 'Your strength is in your vulnerability 💪', emoji: '💪' },
  ],
  angry: [
    { text: 'Channeling emotions into action is powerful 🔥', emoji: '🔥' },
    { text: 'Take a breath, reset your perspective 🌬️', emoji: '🌬️' },
    { text: 'Boundaries are an act of self-love 🛡️', emoji: '🛡️' },
  ],
  anxious: [
    { text: 'One step at a time, you\'ve got this 👣', emoji: '👣' },
    { text: 'Breathe. You are safe right now 🫂', emoji: '🫂' },
    { text: 'Your worries don\'t define your future 🌅', emoji: '🌅' },
  ],
  calm: [
    { text: 'Peace is the greatest luxury 🧘', emoji: '🧘' },
    { text: 'Stay rooted in this moment 🍃', emoji: '🍃' },
    { text: 'Stillness is where wisdom lives 📖', emoji: '📖' },
  ],
  disgust: [
    { text: 'You deserve to be around what uplifts you 🌸', emoji: '🌸' },
    { text: 'Setting standards is self-respect 💎', emoji: '💎' },
    { text: 'Choose peace, let go of what drains you ✋', emoji: '✋' },
  ],
  fear: [
    { text: 'Courage is fear that said yes 🦁', emoji: '🦁' },
    { text: 'You\'ve survived 100% of your worst days 💯', emoji: '💯' },
    { text: 'The brave aren\'t fearless, they act anyway 🚀', emoji: '🚀' },
  ],
  trust: [
    { text: 'Faith in yourself is the best foundation 🏛️', emoji: '🏛️' },
    { text: 'Good things come to those who believe 🎯', emoji: '🎯' },
    { text: 'You are worthy of all good things 👑', emoji: '👑' },
  ],
};

const responsiveValues = {
  horizontalPadding: responsive.getHorizontalPadding(),
  verticalPadding: responsive.getVerticalPadding(),
  buttonPadding: responsive.getButtonPadding(),
};

const getRandomQuote = (emotionName: string): { text: string; emoji: string } => {
  const key = emotionName.toLowerCase();
  const quotes = emotionQuotes[key] || emotionQuotes.calm;
  return quotes[Math.floor(Math.random() * quotes.length)];
};

export default function HomeScreen() {
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dailyQuote, setDailyQuote] = useState<{ text: string; emoji: string } | null>(null);

  const loadMoodEntries = useCallback(async () => {
    try {
      setIsLoading(true);
      const entries = await StorageService.getMoodEntries();
      setMoodEntries(entries);
      
      // Set daily quote based on latest mood, or random if none
      if (entries.length > 0) {
        const quote = getRandomQuote(entries[0].emotion.name);
        setDailyQuote(quote);
      } else {
        const quote = getRandomQuote('calm');
        setDailyQuote(quote);
      }
    } catch (error) {
      console.error('Error loading mood entries:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadMoodEntries();
    }, [loadMoodEntries])
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const day = date.getDate();
    return `${month} ${day}`;
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHours}:${displayMinutes} ${ampm}`;
  };

  const handleAddNewMood = () => {
    router.push('/welcome');
  };

  const handleMoodEntryPress = (entry: MoodEntry) => {
    router.push(`/mood-details/${entry.id}`);
  };

  const latestEntry = moodEntries.length > 0 ? moodEntries[0] : null;

  return (
    <ResponsiveScreen footerHeight={120}>
      <View style={styles.headerSection}>
        <ThemedText style={styles.headerTitle}>Mood Tracker</ThemedText>
        <ThemedText style={styles.headerSubtitle}>Today's check-in</ThemedText>
      </View>
      <View style={styles.content}>
        {/* Mood Entry Card - Show if entry exists */}
        {latestEntry && !isLoading && (
          <Pressable
            style={({ pressed }) => [
              styles.moodCard,
              pressed && styles.moodCardPressed
            ]}
            onPress={() => handleMoodEntryPress(latestEntry)}>
            {/* Decorative Border */}
            <View style={styles.cardBorder} />
            {/* Date and Time Header */}
            <View style={styles.moodCardHeader}>
              <View style={styles.dateTimeGroup}>
                <ThemedText style={styles.dateText}>{formatDate(latestEntry.date)}</ThemedText>
                <ThemedText style={styles.timeText}>{formatTime(latestEntry.date)}</ThemedText>
              </View>
              <Text style={styles.tapIndicator}>tap to view</Text>
            </View>
            {/* Emoji and Text Content */}
            <View style={styles.moodCardContent}>
              <View style={styles.emojiContainer}>
                <Text style={styles.moodEmoji}>{latestEntry.emotion.emoji}</Text>
              </View>
              <View style={styles.moodTextContainer}>
                <ThemedText style={styles.moodText}>
                  I am feeling
                </ThemedText>
                <ThemedText style={styles.moodName}>
                  {latestEntry.emotion.name}
                </ThemedText>
              </View>
              <Text style={styles.arrowIcon}>›</Text>
            </View>
          </Pressable>
        )}
        {/* Empty State - Show when no entries */}
        {!latestEntry && !isLoading && (
          <View style={styles.emptyStateContainer}>
            <Text style={styles.emptyStateEmoji}>📝</Text>
            <ThemedText style={styles.emptyStateTitle}>No moods yet</ThemedText>
            <ThemedText style={styles.emptyStateText}>
              Start tracking your emotional journey by adding your first mood entry
            </ThemedText>
          </View>
        )}
        {/* Daily Motivational Quote */}
        {dailyQuote && (
          <View style={styles.quoteContainer}>
            <Text style={styles.quoteEmoji}>{dailyQuote.emoji}</Text>
            <ThemedText style={styles.quoteText}>{dailyQuote.text}</ThemedText>
          </View>
        )}
      </View>
      {/* Add New Mood Entry Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.button} onPress={handleAddNewMood} activeOpacity={0.85}>
          <Text style={styles.buttonIcon}>+</Text>
          <ThemedText style={styles.buttonText}>add new mood entry</ThemedText>
        </TouchableOpacity>
      </View>
    </ResponsiveScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2F2F2F',
    paddingHorizontal: responsiveValues.horizontalPadding,
    paddingTop: responsiveValues.verticalPadding,
    paddingBottom: responsive.padding.lg,
  },
  headerSection: {
    paddingTop: 28,
    paddingBottom: responsive.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#3F3F3F',
  },
  headerTitle: {
    fontSize: responsive.fontSize.xxl,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: responsive.spacing.xs,
  },
  headerSubtitle: {
    fontSize: responsive.fontSize.base,
    color: '#B0B0B0',
    fontWeight: '400',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: responsive.spacing.lg,
  },
  moodCard: {
    backgroundColor: '#3F3F3F',
    borderRadius: responsive.borderRadius.md,
    padding: responsive.padding.lg,
    marginBottom: responsive.spacing.xl,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    borderLeftWidth: 4,
    borderLeftColor: '#BA68C8',
      elevation: 5,
      ...boxShadow('#000000', 0, 2, 4, 0.3),
  },
  moodCardPressed: {
    backgroundColor: '#4A4A4A',
    transform: [{ scale: 0.98 }],
  },
  cardBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#BA68C8',
    borderTopLeftRadius: responsive.borderRadius.md,
    borderTopRightRadius: responsive.borderRadius.md,
  },
  moodCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsive.spacing.md,
    paddingBottom: responsive.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#4F4F4F',
  },
  dateTimeGroup: {
    gap: responsive.spacing.xs,
  },
  dateText: {
    fontSize: responsive.fontSize.sm,
    color: '#ADFF2F',
    fontWeight: '600',
  },
  timeText: {
    fontSize: responsive.fontSize.xs,
    color: '#B0B0B0',
    fontWeight: '400',
  },
  tapIndicator: {
    fontSize: responsive.fontSize.xs,
    color: '#BA68C8',
    fontWeight: '500',
    fontStyle: 'italic',
  },
  moodCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: responsive.spacing.md,
  },
  emojiContainer: {
    width: responsive.sizes.maxEmojiSize + 16,
    height: responsive.sizes.maxEmojiSize + 16,
    borderRadius: responsive.sizes.maxEmojiSize / 2 + 8,
    backgroundColor: '#4F4F4F',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#BA68C8',
  },
  moodEmoji: {
    fontSize: responsive.sizes.maxEmojiSize,
    textAlign: 'center',
  },
  moodTextContainer: {
    flexDirection: 'column',
    flex: 1,
    gap: responsive.spacing.xs,
  },
  moodText: {
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    color: '#B0B0B0',
  },
  moodName: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: '#ADFF2F',
  },
  arrowIcon: {
    fontSize: responsive.fontSize.xxxl,
    color: '#BA68C8',
    fontWeight: 'bold',
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsive.spacing.xl,
    marginBottom: responsive.spacing.lg,
  },
  emptyStateEmoji: {
    fontSize: responsive.sizes.logoLarge,
    marginBottom: responsive.spacing.md,
  },
  emptyStateTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: responsive.spacing.sm,
  },
  emptyStateText: {
    fontSize: responsive.fontSize.base,
    color: '#B0B0B0',
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: responsive.fontSize.base * 1.6,
  },
  quoteContainer: {
    backgroundColor: '#3F3F3F',
    borderRadius: responsive.borderRadius.md,
    padding: responsive.padding.lg,
    marginBottom: responsive.spacing.lg,
    marginHorizontal: responsive.padding.md,
    borderLeftWidth: 4,
    borderLeftColor: '#ADFF2F',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    ...boxShadow('#000000', 0, 1, 3, 0.2),
  },
  quoteEmoji: {
    fontSize: responsive.sizes.logoSmall,
    marginBottom: responsive.spacing.md,
  },
  quoteText: {
    fontSize: responsive.fontSize.base,
    color: '#FFFFFF',
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: responsive.fontSize.base * 1.6,
    fontStyle: 'italic',
  },
  bottomSection: {
    alignItems: 'center',
    paddingTop: responsive.padding.md,
    paddingBottom: responsive.padding.lg,
  },
  button: {
    backgroundColor: '#BA68C8',
    borderWidth: 2,
    borderColor: '#ADFF2F',
    paddingVertical: responsive.padding.lg,
    paddingHorizontal: responsive.padding.lg,
    borderRadius: responsive.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 400,
    minHeight: responsive.sizes.buttonHeight,
    flexDirection: 'row',
    gap: responsive.spacing.sm,
      elevation: 6,
      ...boxShadow('#BA68C8', 0, 4, 8, 0.18),
  },
  buttonIcon: {
    fontSize: responsive.fontSize.xxl,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: responsive.fontSize.lg,
    fontWeight: 'bold',
    fontFamily: Fonts.serif,
  },
});
