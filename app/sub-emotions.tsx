import AnimatedCard from '@/components/animated-card';
import ResponsiveScreen from '@/components/responsive-screen';
import { boxShadow } from '@/constants/web-shadows';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { EMOTIONS } from '@/constants/emotions';
import * as responsive from '@/constants/responsive';
import { Fonts } from '@/constants/theme';

const responsiveValues = {
  horizontalPadding: responsive.getHorizontalPadding(),
  verticalPadding: responsive.getVerticalPadding(),
  buttonPadding: responsive.getButtonPadding(),
};

export default function SubEmotionsScreen() {
  const { emotionId } = useLocalSearchParams<{ emotionId: string }>();
  const [selectedSubEmotions, setSelectedSubEmotions] = useState<string[]>([]);

  const emotion = EMOTIONS.find((e) => e.id === emotionId);

  if (!emotion) {
    router.back();
    return null;
  }

  const handleSubEmotionToggle = (subEmotionId: string) => {
    setSelectedSubEmotions((prev) =>
      prev.includes(subEmotionId)
        ? prev.filter((id) => id !== subEmotionId)
        : [...prev, subEmotionId]
    );
  };

  const handleContinue = () => {
    router.push({
      pathname: '/journal',
      params: {
        emotionId: emotion.id,
        emotionName: emotion.name,
        emotionEmoji: emotion.emoji,
        subEmotionIds: JSON.stringify(selectedSubEmotions),
      },
    });
  };

  // Format emotion name for question (e.g., "Angry" instead of "Anger")
  const getEmotionNameForQuestion = (name: string) => {
    if (name === 'Anger') return 'Angry';
    if (name === 'Happy') return 'Happy';
    if (name === 'Sad') return 'Sad';
    return name;
  };

  return (
    <ResponsiveScreen footerHeight={120}>
      {/* Top Section: Logo and Title */}
      <View style={styles.topSection}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={['#32CD32', '#FFD700', '#87CEEB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoCircle}
          />
        </View>
        <ThemedText style={styles.title}>Daily mood tracker</ThemedText>
      </View>

      {/* Middle Section */}
      <View style={styles.middleSection}>
        <View style={styles.questionSection}>
          <ThemedText style={styles.question}>Feeling {getEmotionNameForQuestion(emotion.name)} ? Dang! What Exactly?</ThemedText>
          <ThemedText style={styles.instruction}>choose all that apply</ThemedText>
        </View>

        <View style={styles.gridScrollWrapper}>
          <ScrollView contentContainerStyle={styles.subEmotionsInner} showsVerticalScrollIndicator={Platform.OS !== 'web'} nestedScrollEnabled>
            {emotion.subEmotions.map((subEmotion, subIdx) => {
              const isSelected = selectedSubEmotions.includes(subEmotion.id);
              return (
                <AnimatedCard key={subEmotion.id} delay={subIdx * 35} duration={320}>
                  <TouchableOpacity
                    style={[
                      styles.subEmotionButton,
                      {
                        backgroundColor: '#2196F3',
                        opacity: isSelected ? 1 : 0.85,
                        transform: isSelected ? [{ scale: 1.05 }] : [{ scale: 1 }],
                      },
                    ]}
                    onPress={() => handleSubEmotionToggle(subEmotion.id)}
                    activeOpacity={0.7}
                  >
                    <ThemedText style={styles.subEmotionText} numberOfLines={2}>{subEmotion.name}</ThemedText>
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
          style={[styles.button, selectedSubEmotions.length === 0 && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={selectedSubEmotions.length === 0}
          activeOpacity={0.8}
        >
          <ThemedText style={styles.buttonText}>Continue</ThemedText>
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
    paddingTop: responsiveValues.verticalPadding - 10,
    paddingBottom: responsive.padding.lg,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.spacing.md,
  },
  logoContainer: {
    marginRight: responsive.spacing.sm,
  },
  logoCircle: {
    width: responsive.sizes.logoSmall - 4,
    height: responsive.sizes.logoSmall - 4,
    borderRadius: (responsive.sizes.logoSmall - 4) / 2,
  },
  title: {
    fontSize: responsive.fontSize.lg - 2,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: Fonts.serif,
    flex: 1,
    letterSpacing: 0.3,
  },
  middleSection: {
    justifyContent: 'center',
    paddingVertical: responsive.padding.md,
  },
  questionSection: {
    alignItems: 'center',
    marginBottom: responsive.spacing.lg,
    paddingHorizontal: responsive.padding.sm,
  },
  question: {
    fontSize: responsive.fontSize.xxl - 2,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: responsive.spacing.sm,
    textAlign: 'center',
    lineHeight: (responsive.fontSize.xxl - 2) * 1.4,
    letterSpacing: 0.2,
  },
  instruction: {
    fontSize: responsive.fontSize.sm,
    color: '#B0B0B0',
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  gridContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: responsive.padding.xs,
  },
  gridScrollWrapper: {
    width: '100%',
    maxHeight: 480,
    borderWidth: 0,
    borderRadius: responsive.borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  subEmotionsInner: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingVertical: responsive.padding.lg,
    paddingHorizontal: responsive.padding.md,
    justifyContent: 'center',
    gap: 14,
  },
  subEmotionButton: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsive.padding.lg,
    paddingHorizontal: responsive.padding.lg,
    minHeight: 100,
    minWidth: 95,
    flex: 0,
    width: 'auto',
    borderRadius: 16,
    elevation: 4,
    ...boxShadow('#2196F3', 0, 3, 6, 0.25),
  },
  subEmotionText: {
    fontSize: responsive.SCREEN_SIZES.SMALL ? responsive.fontSize.sm : responsive.fontSize.base,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.4,
    lineHeight: responsive.fontSize.base * 1.5,
    maxWidth: '100%',
  },
  bottomSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: responsive.padding.md,
    paddingBottom: responsive.padding.xs,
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
    elevation: 3,
    ...boxShadow('#000', 0, 2, 4, 0.12),
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: responsive.fontSize.lg - 1,
    fontWeight: 'bold',
    fontFamily: Fonts.serif,
    letterSpacing: 0.5,
  },
});
