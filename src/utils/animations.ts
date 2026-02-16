/**
 * Animation Utilities
 * 
 * Reusable animation configurations and helpers for smooth UI transitions.
 */

import { Animated, Easing } from 'react-native';

// Animation configurations
export const ANIMATION_CONFIG = {
  DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500,
  },
  EASING: {
    SMOOTH: Easing.bezier(0.25, 0.1, 0.25, 1),
    BOUNCE: Easing.bezier(0.34, 1.56, 0.64, 1),
    EASE_OUT: Easing.out(Easing.cubic),
    EASE_IN_OUT: Easing.inOut(Easing.cubic),
  },
};

/**
 * Create a fade animation
 */
export const createFadeAnimation = (
  animatedValue: Animated.Value,
  toValue: number,
  duration: number = ANIMATION_CONFIG.DURATION.NORMAL
): Animated.CompositeAnimation => {
  return Animated.timing(animatedValue, {
    toValue,
    duration,
    easing: ANIMATION_CONFIG.EASING.SMOOTH,
    useNativeDriver: true,
  });
};

/**
 * Create a slide animation
 */
export const createSlideAnimation = (
  animatedValue: Animated.Value,
  toValue: number,
  duration: number = ANIMATION_CONFIG.DURATION.NORMAL
): Animated.CompositeAnimation => {
  return Animated.timing(animatedValue, {
    toValue,
    duration,
    easing: ANIMATION_CONFIG.EASING.EASE_OUT,
    useNativeDriver: true,
  });
};

/**
 * Create a scale animation with bounce effect
 */
export const createScaleAnimation = (
  animatedValue: Animated.Value,
  toValue: number,
  duration: number = ANIMATION_CONFIG.DURATION.FAST
): Animated.CompositeAnimation => {
  return Animated.spring(animatedValue, {
    toValue,
    friction: 8,
    tension: 100,
    useNativeDriver: true,
  });
};

/**
 * Create a pulse animation
 */
export const createPulseAnimation = (
  animatedValue: Animated.Value
): Animated.CompositeAnimation => {
  return Animated.loop(
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 1.1,
        duration: 1000,
        easing: ANIMATION_CONFIG.EASING.EASE_IN_OUT,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1000,
        easing: ANIMATION_CONFIG.EASING.EASE_IN_OUT,
        useNativeDriver: true,
      }),
    ])
  );
};

/**
 * Hook-like helper for screen transitions
 */
export const screenTransition = {
  fadeIn: (opacity: Animated.Value, callback?: () => void) => {
    createFadeAnimation(opacity, 1, ANIMATION_CONFIG.DURATION.NORMAL).start(callback);
  },
  fadeOut: (opacity: Animated.Value, callback?: () => void) => {
    createFadeAnimation(opacity, 0, ANIMATION_CONFIG.DURATION.FAST).start(callback);
  },
  slideInFromRight: (translateX: Animated.Value, width: number, callback?: () => void) => {
    translateX.setValue(width);
    createSlideAnimation(translateX, 0, ANIMATION_CONFIG.DURATION.NORMAL).start(callback);
  },
  slideOutToLeft: (translateX: Animated.Value, width: number, callback?: () => void) => {
    createSlideAnimation(translateX, -width, ANIMATION_CONFIG.DURATION.NORMAL).start(callback);
  },
  slideInFromLeft: (translateX: Animated.Value, width: number, callback?: () => void) => {
    translateX.setValue(-width);
    createSlideAnimation(translateX, 0, ANIMATION_CONFIG.DURATION.NORMAL).start(callback);
  },
  slideOutToRight: (translateX: Animated.Value, width: number, callback?: () => void) => {
    createSlideAnimation(translateX, width, ANIMATION_CONFIG.DURATION.NORMAL).start(callback);
  },
};
