import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import ResponsiveScreen from '@/components/responsive-screen';
import { ThemedText } from '@/components/themed-text';
import * as responsive from '@/constants/responsive';
import { Fonts } from '@/constants/theme';

const responsiveValues = {
  horizontalPadding: responsive.getHorizontalPadding(),
};

export default function WelcomeScreen() {
  const handleGetStarted = () => {
    router.push('/onboarding');
  };

  return (
    <ResponsiveScreen footerHeight={110}>
      <View style={styles.centerSection}>
        <View style={styles.contentBlock}>
          <ThemedText style={styles.mainTitle}>Daily Mood Tracker</ThemedText>
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={['#FFB84D', '#FFD700', '#32CD32', '#87CEEB', '#4682B4']}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={styles.logoCircle}
            />
          </View>
          <View style={styles.bottomContent}>
            <ThemedText style={styles.subtext}>Track and understand your emotions quickly.</ThemedText>
            <TouchableOpacity style={styles.button} onPress={handleGetStarted} activeOpacity={0.8}>
              <ThemedText style={styles.buttonText}>Get Started</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ResponsiveScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2F2F2F',
    paddingHorizontal: responsiveValues.horizontalPadding,
  },
  centerSection: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 24,
  },
  contentBlock: {
    backgroundColor: '#3A3A3A',
    borderRadius: responsive.borderRadius.lg,
    paddingVertical: responsive.padding.xl,
    paddingHorizontal: 16,
    alignItems: 'center',
    width: '100%',
    maxWidth: 440,
  },
  mainTitle: {
    fontSize: responsive.fontSize.xxxl,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: responsive.spacing.xl,
    textAlign: 'center',
    fontFamily: Fonts.serif,
    letterSpacing: -0.5,
  },
  logoContainer: {
    marginBottom: responsive.spacing.lg,
  },
  logoCircle: {
    width: responsive.sizes.logoLarge,
    height: responsive.sizes.logoLarge,
    borderRadius: responsive.sizes.logoLarge / 2,
    alignSelf: 'center',
  },
  bottomContent: {
    alignItems: 'center',
    width: '100%',
  },
  subtext: {
    fontSize: responsive.fontSize.base,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: responsive.spacing.lg,
    paddingHorizontal: responsive.padding.md,
  },
  button: {
    backgroundColor: '#A8E6CF',
    paddingVertical: responsive.padding.md,
    paddingHorizontal: responsive.padding.lg,
    borderRadius: responsive.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: responsive.sizes.buttonWidth,
    minHeight: responsive.sizes.buttonHeight,
  },
  buttonText: {
    color: '#2F2F2F',
    fontSize: responsive.fontSize.lg,
    fontWeight: 'bold',
  },
});

