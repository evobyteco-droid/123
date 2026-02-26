import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  interpolate,
  Extrapolate,
  runOnJS,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface AnimatedSplashProps {
  onAnimationComplete: () => void;
}

export default function AnimatedSplash({ onAnimationComplete }: AnimatedSplashProps) {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const rotate = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textScale = useSharedValue(0.5);
  const containerOpacity = useSharedValue(1);
  const glowScale = useSharedValue(1);

  useEffect(() => {
    // Initial logo animation
    scale.value = withSequence(
      withTiming(0.3, { duration: 300, easing: Easing.out(Easing.quad) }),
      withSpring(1.2, { damping: 12, stiffness: 100 }),
      withTiming(1, { duration: 200 })
    );

    opacity.value = withTiming(1, { duration: 400 });

    rotate.value = withSequence(
      withTiming(360, { duration: 800, easing: Easing.out(Easing.quad) }),
      withTiming(0, { duration: 0 })
    );

    // Glow pulse animation
    glowScale.value = withSequence(
      withDelay(800, withTiming(1.3, { duration: 600, easing: Easing.inOut(Easing.quad) })),
      withTiming(1, { duration: 600, easing: Easing.inOut(Easing.quad) })
    );

    // Text animation
    textOpacity.value = withDelay(600, withTiming(1, { duration: 500 }));
    textScale.value = withDelay(600, 
      withSpring(1, { damping: 15, stiffness: 120 })
    );

    // Exit animation
    containerOpacity.value = withDelay(2500, 
      withTiming(0, { duration: 500 }, (finished) => {
        if (finished) {
          runOnJS(onAnimationComplete)();
        }
      })
    );
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
    opacity: interpolate(glowScale.value, [1, 1.3], [0.6, 0]),
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ scale: textScale.value }],
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <View style={styles.content}>
        {/* Glow effect */}
        <Animated.View style={[styles.glow, glowStyle]} />
        
        {/* Logo container */}
        <Animated.View style={[styles.logoContainer, logoStyle]}>
          <View style={styles.logoInner}>
            <Text style={styles.logoText}>C</Text>
          </View>
          <View style={styles.logoRing} />
        </Animated.View>

        {/* Brand name */}
        <Animated.View style={[styles.textContainer, textStyle]}>
          <Text style={styles.brandText}>ClatVerse</Text>
          <Text style={styles.tagline}>Your Gateway to Legal Excellence</Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#fbbf24',
  },
  logoContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  logoInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fbbf24',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20,
  },
  logoRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#f59e0b',
    opacity: 0.6,
  },
  logoText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#0a0a0a',
    fontFamily: 'Inter-Bold',
  },
  textContainer: {
    alignItems: 'center',
  },
  brandText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fbbf24',
    fontFamily: 'Inter-Bold',
    letterSpacing: 2,
    textShadowColor: 'rgba(251, 191, 36, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  tagline: {
    fontSize: 14,
    color: '#9ca3af',
    fontFamily: 'Inter-Regular',
    marginTop: 8,
    letterSpacing: 1,
  },
});