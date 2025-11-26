import { boxShadow } from '@/constants/web-shadows';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import * as responsive from '@/constants/responsive';
import { Fonts } from '@/constants/theme';
import { MoodEntry, StorageService } from '@/services/storage';

const responsiveValues = {
  horizontalPadding: responsive.getHorizontalPadding(),
  verticalPadding: responsive.getVerticalPadding(),
  buttonPadding: responsive.getButtonPadding(),
};

export default function MoodDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [moodEntry, setMoodEntry] = useState<MoodEntry | null>(null);

  useEffect(() => {
    loadMoodEntry();
  }, [id]);

  const loadMoodEntry = async () => {
    if (!id) return;
    try {
      const entry = await StorageService.getMoodEntryById(id);
      setMoodEntry(entry);
    } catch (error) {
      console.error('Error loading mood entry:', error);
    }
  };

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

  if (!moodEntry) {
    return (
      <View style={styles.container}>
        <ThemedText style={styles.loadingText}>Loading...</ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>Detailed screen</ThemedText>
      </View>

      {/* Daily Mood Tracker Section */}
      <View style={styles.trackerSection}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={['#32CD32', '#87CEEB', '#9C27B0']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.logoCircle}
          />
        </View>
        <ThemedText style={styles.trackerTitle}>Daily mood tracker</ThemedText>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* First Card - Mood Details */}
        <View style={styles.moodCard}>
          {/* Date and Time Header */}
          <View style={styles.moodCardHeader}>
            <ThemedText style={styles.dateText}>{formatDate(moodEntry.date)}</ThemedText>
            <ThemedText style={styles.timeText}>{formatTime(moodEntry.date)}</ThemedText>
          </View>

          {/* Emoji */}
          <View style={styles.emojiContainer}>
            <Text style={styles.moodEmoji}>{moodEntry.emotion.emoji}</Text>
          </View>

          {/* Main Emotion Text */}
          <ThemedText style={styles.moodText}>
            I am feeling {moodEntry.emotion.name.toLowerCase()}
          </ThemedText>

          {/* Sub-emotions */}
          {moodEntry.subEmotions && moodEntry.subEmotions.length > 0 && (
            <View style={styles.subEmotionsContainer}>
              {moodEntry.subEmotions.map((subEmotion) => (
                <ThemedText key={subEmotion.id} style={styles.subEmotionText}>
                  I am feeling {subEmotion.name.toLowerCase()}
                </ThemedText>
              ))}
            </View>
          )}
        </View>

        {/* Second Card - Journal */}
        {moodEntry.journal && (
          <View style={styles.journalContainer}>
            <ThemedText style={styles.journalText}>{moodEntry.journal}</ThemedText>
          </View>
        )}
      </ScrollView>

      {/* Back to Home Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.back()}
          activeOpacity={0.8}>
          <ThemedText style={styles.buttonText}>back to home</ThemedText>
        </TouchableOpacity>
      </View>
    </View>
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
  header: {
    marginBottom: responsive.spacing.md,
  },
  headerTitle: {
    fontSize: responsive.fontSize.base,
    color: '#B0B0B0',
    fontWeight: '400',
  },
  trackerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.spacing.lg,
  },
  logoContainer: {
    marginRight: responsive.spacing.md,
  },
  logoCircle: {
    width: responsive.sizes.logoSmall,
    height: responsive.sizes.logoSmall,
    borderRadius: responsive.sizes.logoSmall / 2,
  },
  trackerTitle: {
    fontSize: responsive.fontSize.lg,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: Fonts.serif,
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: responsive.padding.md,
    gap: responsive.spacing.md,
  },
  moodCard: {
    backgroundColor: '#4A3A5A',
    borderRadius: responsive.borderRadius.md,
    padding: responsive.padding.lg,
    width: '100%',
    alignSelf: 'center',
    maxWidth: 400,
    // web: use CSS box-shadow instead of RN shadow* props to avoid web deprecation warnings
    ...boxShadow('#000000', 0, 2, 4, 0.12),
  },
  moodCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsive.spacing.lg,
  },
  dateText: {
    fontSize: responsive.fontSize.sm,
    color: '#B0B0B0',
    fontWeight: '400',
  },
  timeText: {
    fontSize: responsive.fontSize.sm,
    color: '#B0B0B0',
    fontWeight: '400',
  },
  emojiContainer: {
    alignItems: 'flex-start',
    marginBottom: responsive.spacing.md,
  },
  moodEmoji: {
    fontSize: responsive.sizes.logoLarge * 0.32,
  },
  moodText: {
    fontSize: responsive.fontSize.xl - 2,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: responsive.spacing.md,
    lineHeight: (responsive.fontSize.xl - 2) * 1.36,
  },
  subEmotionsContainer: {
    gap: responsive.spacing.sm,
    marginTop: responsive.spacing.xs,
  },
  subEmotionText: {
    fontSize: responsive.fontSize.base,
    color: '#FFFFFF',
    fontWeight: '400',
    lineHeight: responsive.fontSize.base * 1.5,
  },
  journalContainer: {
    backgroundColor: '#5A4A6A',
    borderRadius: responsive.borderRadius.md,
    padding: responsive.padding.lg,
    width: '100%',
    alignSelf: 'center',
    maxWidth: 400,
  },
  journalText: {
    fontSize: responsive.fontSize.base,
    color: '#B0B0B0',
    lineHeight: responsive.fontSize.base * 1.5,
    fontWeight: '400',
  },
  bottomSection: {
    alignItems: 'center',
    paddingTop: responsive.padding.md,
  },
  button: {
    backgroundColor: '#9C27B0',
    borderWidth: 2,
    borderColor: '#FFEB3B',
    ...responsiveValues.buttonPadding,
    borderRadius: responsive.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 400,
    minHeight: responsive.sizes.buttonHeight,
    // subtle elevated effect on web
    ...boxShadow('#BA68C8', 0, 4, 8, 0.18),
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: responsive.fontSize.lg,
    fontWeight: 'bold',
    fontFamily: Fonts.serif,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: responsive.fontSize.base,
    textAlign: 'center',
    marginTop: responsive.spacing.xl,
  },
});

