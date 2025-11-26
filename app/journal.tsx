import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import AnimatedCard from '@/components/animated-card';
import ResponsiveScreen from '@/components/responsive-screen';
import { ThemedText } from '@/components/themed-text';
import { EMOTIONS } from '@/constants/emotions';
import * as responsive from '@/constants/responsive';
import { Fonts } from '@/constants/theme';
import { boxShadow } from '@/constants/web-shadows';
import { MoodEntry, StorageService } from '@/services/storage';

const responsiveValues = {
  horizontalPadding: responsive.getHorizontalPadding(),
  verticalPadding: responsive.getVerticalPadding(),
  buttonPadding: responsive.getButtonPadding(),
};

export default function JournalScreen() {
  const params = useLocalSearchParams<{
    emotionId?: string;
    emotionName?: string;
    emotionEmoji?: string;
    subEmotionIds?: string;
  }>();

  const [journalText, setJournalText] = useState('');
  const [entries, setEntries] = useState<MoodEntry[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const items = await StorageService.getMoodEntries();
      if (mounted) setEntries(items.slice(0, 9));
    })();
    return () => { mounted = false; };
  }, []);

  // Build emotion object from params when present
  const emotion = params?.emotionId
    ? {
        id: params.emotionId,
        name: params.emotionName || '',
        emoji: params.emotionEmoji || '',
      }
    : undefined;

  const subEmotionIds: string[] = params?.subEmotionIds ? JSON.parse(params.subEmotionIds) : [];
  // Map subEmotionIds to full objects when possible
  const selectedSubEmotions = (() => {
    if (!params?.emotionId || !Array.isArray(subEmotionIds)) return [];
    const parent = EMOTIONS.find((e) => e.id === params.emotionId);
    if (!parent) return [];
    return parent.subEmotions
      .filter((s) => subEmotionIds.includes(s.id))
      .map((s) => ({ id: s.id, name: s.name, emoji: s.emoji }));
  })();

  const handleTextChange = (text: string) => {
    setJournalText(text);
  };

  const handleContinue = async () => {
    // If we have an emotion selected from the previous screen, save it as a new mood entry
    try {
      if (emotion) {
        const newEntry: MoodEntry = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          emotion: {
            id: emotion.id,
            name: emotion.name,
            emoji: emotion.emoji,
          },
          subEmotions: selectedSubEmotions,
          journal: journalText || undefined,
        };

        await StorageService.saveMoodEntry(newEntry);
      }
    } catch (err) {
      console.error('Failed to save mood entry:', err);
    } finally {
      // Navigate back to home (tabs)
      router.replace('/(tabs)');
    }
  };

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString();
  };

  const formatTime = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // fill up to 4 slots with null placeholders (show the 4 most recent)
  const gridSlots = Array.from({ length: 4 }).map((_, i) => entries[i] || null);

  return (
    <ResponsiveScreen footerHeight={120}>
      {/* Header */}
      <View style={styles.topSection}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={['#32CD32', '#FFD700', '#87CEEB']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.logoCircle}
          />
        </View>
        <ThemedText style={styles.title}>Daily mood tracker</ThemedText>
      </View>

      {/* (Recent Emotions moved below journal input for better flow) */}

      {/* Journal Input Section */}
      <View style={styles.middleSection}>
        <ThemedText style={styles.question}>Anything else you want to jot down?</ThemedText>
        <ThemedText style={styles.instruction}>Write a short note about how you&apos;re feeling.</ThemedText>
        <View style={styles.journalInputContainer}>
          <TextInput
            style={styles.journalInput}
            placeholder="Enter your journal"
            placeholderTextColor="#9BA1A6"
            value={journalText}
            onChangeText={handleTextChange}
            multiline
            textAlignVertical="top"
          />
        </View>
        {/* Inline preview of the emotion selected above (before saving) */}
        {emotion && (
          <View style={styles.previewContainer} accessible accessibilityLabel={`Selected emotion ${emotion.name}`}>
            <Text style={styles.previewEmoji}>{emotion.emoji}</Text>
            <ThemedText style={styles.previewEmotionName}>{emotion.name}</ThemedText>
            {selectedSubEmotions && selectedSubEmotions.length > 0 && (
              <View style={styles.previewSubList}>
                {selectedSubEmotions.map((s) => (
                  <View key={s.id} style={styles.previewSubItem}>
                    <ThemedText style={styles.previewSubText}>{s.name}</ThemedText>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </View>

      {/* Recent Emotions */}
      <View style={styles.sectionHeader}>
        <ThemedText style={styles.sectionTitle}>Recent Emotions</ThemedText>
        <ThemedText style={styles.sectionSubtitle}>Your latest mood check-ins at a glance</ThemedText>
      </View>

      <View style={styles.gridContainer}>
        {gridSlots.map((entry, idx) => (
          <AnimatedCard key={`recent-${idx}`} delay={idx * 40} duration={350}>
            <Pressable
              style={({ pressed }) => [
                styles.card,
                entry ? styles.cardActive : styles.cardEmpty,
                pressed && styles.cardPressed,
              ]}
              accessibilityLabel={entry ? `${entry.emotion.name} on ${formatDate(entry.date)} at ${formatTime(entry.date)}` : 'Empty slot'}
              onPress={() => entry && router.push(`/mood-details/${entry.id}`)}
              android_ripple={{ color: '#ADFF2F22' }}
            >
              {entry ? (
                <View style={styles.cardContent}>
                  <Text style={styles.cardDate}>{formatDate(entry.date)}</Text>
                  <Text style={styles.cardEmoji}>{entry.emotion.emoji}</Text>
                  <Text style={styles.cardLabel} numberOfLines={1}>{entry.emotion.name}</Text>
                  <Text style={styles.cardTime}>{formatTime(entry.date)}</Text>
                </View>
              ) : (
                <Text style={styles.cardEmptyText}>—</Text>
              )}
            </Pressable>
          </AnimatedCard>
        ))}
      </View>

      {/* Bottom Button */} 
      <View style={styles.bottomSection}>
        <Pressable style={styles.button} onPress={handleContinue} accessibilityLabel="Continue to home">
          <ThemedText style={styles.buttonText}>Continue</ThemedText>
        </Pressable>
      </View>
    </ResponsiveScreen>
  );
}

const styles = StyleSheet.create({
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 12,
  },
  logoContainer: {
    marginRight: responsive.spacing.md,
  },
  logoCircle: {
    width: responsive.sizes.logoSmall,
    height: responsive.sizes.logoSmall,
    borderRadius: responsive.sizes.logoSmall / 2,
  },
  title: {
    fontSize: responsive.fontSize.lg,
    fontWeight: '800',
    color: '#FFFFFF',
    fontFamily: Fonts.serif,
    flex: 1,
  },
  sectionHeader: {
    marginTop: responsive.spacing.md,
    marginBottom: responsive.spacing.sm,
  },
  sectionTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionSubtitle: {
    fontSize: responsive.fontSize.base,
    color: '#B0B0B0',
    marginTop: 4,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: responsive.spacing.md,
    marginBottom: responsive.spacing.lg,
    paddingHorizontal: responsive.padding.sm,
  },
  card: {
    // two-column centered layout
    flexBasis: '48%',
    minWidth: 140,
    minHeight: 160,
    backgroundColor: '#3F3F3F',
    borderRadius: responsive.borderRadius.lg,
    padding: responsive.padding.md,
    borderWidth: 1.5,
    borderColor: '#4A4A4A',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    ...boxShadow('#000000', 0, 4, 8, 0.15),
  },
  cardContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    gap: responsive.spacing.xs,
  },
  cardActive: {
    borderColor: '#BA68C8',
    backgroundColor: '#2d2d3d',
  },
  cardEmpty: {
    borderStyle: 'dashed',
    borderColor: '#555',
    backgroundColor: '#252535',
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  cardDate: {
    color: '#9BA1A6',
    fontSize: responsive.fontSize.xs,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  cardTime: {
    color: '#7A8086',
    fontSize: responsive.fontSize.xs,
    fontWeight: '400',
  },
  cardEmoji: {
    fontSize: responsive.SCREEN_SIZES.SMALL ? responsive.sizes.minEmojiSize * 0.9 : responsive.sizes.minEmojiSize * 1.1,
    marginVertical: responsive.spacing.xs,
    textAlign: 'center',
  },
  cardLabel: {
    color: '#ADFF2F',
    fontSize: responsive.fontSize.sm,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  cardEmptyText: {
    color: '#5A6166',
    fontSize: responsive.fontSize.lg,
    textAlign: 'center',
  },
  middleSection: {
    justifyContent: 'flex-start',
  },
  question: {
    fontSize: responsive.fontSize.xxl,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'left',
    marginBottom: responsive.spacing.md,
    lineHeight: responsive.fontSize.xxl * 1.4,
  },
  instruction: {
    fontSize: responsive.fontSize.base,
    color: '#B0B0B0',
    textAlign: 'left',
    marginBottom: responsive.spacing.md,
    lineHeight: responsive.fontSize.base * 1.5,
  },
  journalInputContainer: {
    backgroundColor: '#4A3A5A',
    borderRadius: responsive.borderRadius.md,
    borderWidth: 1,
    borderColor: '#5A4A6A',
    padding: responsive.padding.md,
    minHeight: 160,
    marginBottom: responsive.spacing.md,
    // keep some space so preview doesn't stick to input
    paddingBottom: responsive.spacing.md,
  },
  journalInput: {
    fontSize: responsive.fontSize.base,
    lineHeight: responsive.fontSize.base * 1.5,
    color: '#FFFFFF',
    flex: 1,
    textAlignVertical: 'top',
  },
  bottomSection: {
    alignItems: 'center',
    paddingTop: responsive.padding.md,
  },
  button: {
    backgroundColor: '#BA68C8',
    borderWidth: 2,
    borderColor: '#FFD700',
    ...responsiveValues.buttonPadding,
    borderRadius: responsive.borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: responsive.sizes.buttonWidth,
    minHeight: responsive.sizes.buttonHeight,
    paddingHorizontal: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: responsive.fontSize.lg,
    fontWeight: 'bold',
    fontFamily: Fonts.serif,
  },
  // Inline preview styles
  previewContainer: {
    backgroundColor: '#3F3F3F',
    borderRadius: responsive.borderRadius.md,
    padding: responsive.padding.md,
    marginTop: responsive.spacing.md,
    marginBottom: responsive.spacing.md,
    alignItems: 'center',
    ...boxShadow('#000', 0, 2, 4, 0.12),
  },
  previewEmoji: {
    fontSize: responsive.sizes.minEmojiSize * 1.2,
    marginBottom: responsive.spacing.xs,
  },
  previewEmotionName: {
    fontSize: responsive.fontSize.lg,
    fontWeight: '700',
    color: '#ADFF2F',
    marginBottom: responsive.spacing.sm,
  },
  previewSubList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  previewSubItem: {
    backgroundColor: '#2D2D2D',
    paddingHorizontal: responsive.padding.sm,
    paddingVertical: 6,
    borderRadius: responsive.borderRadius.sm,
    margin: 4,
  },
  previewSubText: {
    color: '#FFFFFF',
    fontSize: responsive.fontSize.sm,
  },
});
