import { boxShadow } from '@/constants/web-shadows';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import AnimatedCard from '@/components/animated-card';
import ResponsiveScreen from '@/components/responsive-screen';
import { ThemedText } from '@/components/themed-text';
import { EMOTIONS } from '@/constants/emotions';
import * as responsive from '@/constants/responsive';
import { Fonts } from '@/constants/theme';

// Order of emotions to match the design: Happiness, Sadness, Surprise, Fear, Anger, Disgust, Anticipation, Trust
const EMOTION_ORDER = ['happy', 'sad', 'surprise', 'fear', 'anger', 'disgust', 'anticipation', 'trust'];

// Map emotion names for display
const EMOTION_NAMES: { [key: string]: string } = {
  happy: 'Happiness',
  sad: 'Sadness',
  surprise: 'Surprise',
  fear: 'Fear',
  anger: 'Anger',
  disgust: 'Disgust',
  anticipation: 'Anticipation',
  trust: 'Trust',
};

// Map emojis for display (using heart for Trust and expectant face for Anticipation as shown in design)
const EMOTION_EMOJIS: { [key: string]: string } = {
  happy: '😊',
  sad: '😢',
  surprise: '😲',
  fear: '😨',
  anger: '😠',
  disgust: '🤢',
  anticipation: '😃', // Yellow smiley face with wide open smile
  trust: '❤️',
};

// Get responsive values once at module level
const responsiveValues = {
  horizontalPadding: responsive.getHorizontalPadding(),
  verticalPadding: responsive.getVerticalPadding(),
  buttonPadding: responsive.getButtonPadding(),
};

// Decide number of columns based on breakpoints so labels don't break mid-word on small phones
const COLUMNS = responsive.SCREEN_SIZES.SMALL ? 3 : 4;
// compute pixel width for each emotion button to avoid TypeScript issues with percentage strings
const SCREEN_WIDTH = Dimensions.get('window').width;
const horizontalPaddingTotal = responsive.getHorizontalPadding() * 2 + responsive.padding.md * 2; // approximate grid padding + container padding
const gutterTotal = (COLUMNS - 1) * 8; // small gap between items
const emotionButtonWidthPx = Math.floor((SCREEN_WIDTH - horizontalPaddingTotal - gutterTotal) / COLUMNS);

export default function OnboardingScreen() {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

  const handleEmotionSelect = (emotionId: string) => {
    setSelectedEmotion(emotionId);
  };

  const handleContinue = () => {
    if (selectedEmotion) {
      router.push({
        pathname: '/sub-emotions',
        params: { emotionId: selectedEmotion },
      });
    }
  };

  // Get emotions in the correct order
  const orderedEmotions = EMOTION_ORDER.map((id) => EMOTIONS.find((e) => e.id === id)).filter(Boolean);

  return (
    <ResponsiveScreen footerHeight={120}>
      {/* Top Section: Logo and Title */}
      <View style={styles.topSection}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={['#32CD32', '#FFD700', '#FF8C00', '#87CEEB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoCircle}
          />
        </View>
        <ThemedText style={styles.title}>Daily mood tracker</ThemedText>
      </View>

      {/* Middle Section */}
      <View style={styles.middleSection}>
        <ThemedText style={styles.question}>How are you ?</ThemedText>
        <ThemedText style={styles.instruction}>Choose 1 emotion</ThemedText>

        {/* Emojis grid: allow internal scrolling when content grows */}
        <View style={styles.gridScrollWrapper}>
          <ScrollView
            contentContainerStyle={styles.emotionsGridInner}
            showsVerticalScrollIndicator={Platform.OS !== 'web'}
            nestedScrollEnabled
          >
            {orderedEmotions.map((emotion, emotionIdx) => {
              if (!emotion) return null;
              const displayName = EMOTION_NAMES[emotion.id] || emotion.name;
              const displayEmoji = EMOTION_EMOJIS[emotion.id] || emotion.emoji;
              const isSelected = selectedEmotion === emotion.id;

              return (
                <AnimatedCard key={emotion.id} delay={emotionIdx * 30} duration={300}>
                  <TouchableOpacity
                    style={[
                      styles.emotionButton,
                      isSelected && styles.emotionButtonSelected,
                    ]}
                    onPress={() => handleEmotionSelect(emotion.id)}
                    activeOpacity={0.85}
                    accessibilityLabel={displayName}
                    accessibilityState={{ selected: isSelected }}>
                    <Text style={[styles.emotionEmoji, isSelected && { color: '#2F2F2F' }]}>{displayEmoji}</Text>
                    <ThemedText style={[styles.emotionLabel, isSelected && { color: '#2F2F2F' }]} numberOfLines={2}>{displayName}</ThemedText>
                  </TouchableOpacity>
                </AnimatedCard>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {/* Bottom Section: Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={[styles.button, !selectedEmotion && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={!selectedEmotion}
          activeOpacity={0.8}
        >
          <ThemedText style={styles.buttonText}>Choose 1</ThemedText>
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
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.spacing.xl,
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
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: Fonts.serif,
    flex: 1,
  },
  middleSection: {
    justifyContent: 'flex-start',
    paddingTop: 8,
  },
  question: {
    fontSize: responsive.fontSize.xl,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: responsive.spacing.sm,
    textAlign: 'left',
  },
  instruction: {
    fontSize: responsive.fontSize.base,
    color: '#B0B0B0',
    marginBottom: responsive.spacing.md,
    textAlign: 'left',
  },
  gridScrollWrapper: {
    width: '100%',
    maxHeight: 400,
    borderWidth: 1,
    borderColor: '#FFD700',
    borderRadius: responsive.borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  emotionsGridInner: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingVertical: responsive.padding.lg,
    paddingHorizontal: responsive.padding.md,
    justifyContent: 'center',
    gap: 14,
  },
  emotionButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFD700',
    borderRadius: responsive.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsive.padding.lg,
    paddingHorizontal: responsive.padding.lg,
    flexDirection: 'column',
    minHeight: 110,
    minWidth: 85,
    flex: 0,
    width: 'auto',
  },
  emotionButtonSelected: {
    backgroundColor: '#FFD700',
    elevation: 3,
    ...boxShadow('#FFD700', 0, 2, 4, 0.15),
  },
  emotionEmoji: {
    fontSize: responsive.sizes.minEmojiSize * 1.2,
    marginBottom: responsive.spacing.xs,
  },
  emotionLabel: {
    fontSize: responsive.fontSize.xs,
    fontWeight: '500',
    textAlign: 'center',
    color: '#FFFFFF',
    lineHeight: responsive.fontSize.xs * 1.3,
    maxWidth: '100%',
  },
  emotionButtonSelected_emoji: {
    color: '#2F2F2F',
  },
  emotionButtonSelected_label: {
    color: '#2F2F2F',
  },
  bottomSection: {
    alignItems: 'center',
    paddingTop: responsive.padding.md,
  },
  button: {
    backgroundColor: '#BA68C8',
    borderWidth: 2,
    borderColor: '#ADFF2F',
    ...responsiveValues.buttonPadding,
    borderRadius: responsive.borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: responsive.sizes.buttonWidth,
    minHeight: responsive.sizes.buttonHeight,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: responsive.fontSize.lg,
    fontWeight: 'bold',
    fontFamily: Fonts.serif,
  },
});
