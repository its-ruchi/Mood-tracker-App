import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

type Props = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  style?: any;
};

/**
 * AnimatedCard: Provides staggered fade-in + scale animation for grid items.
 * Useful for recent emotions grid, emotion selection buttons, etc.
 * @param delay - milliseconds to delay animation start
 * @param duration - animation duration in ms
 */
export default function AnimatedCard({ children, delay = 0, duration = 400, style }: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [fadeAnim, scaleAnim, delay, duration]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
