/**
 * Welcome Screen Component
 * 
 * Displays the app intro with language selection and Start Quiz button.
 * Features smooth animations and i18n support.
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';
import { WelcomeScreenProps } from '../types';
import { useLanguage, Language } from '../i18n/LanguageContext';
import { useSound } from '../utils/sounds';
import { colors, spacing, borderRadius, typography, shadows } from '../theme';
import { createPulseAnimation, createFadeAnimation, ANIMATION_CONFIG } from '../utils/animations';

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const { t, language, setLanguage } = useLanguage();
  const { playTap, playTransition } = useSound();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const dragonPulse = useRef(new Animated.Value(1)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  
  // Staggered fade-in for animal rows
  const row1Opacity = useRef(new Animated.Value(0)).current;
  const row2Opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entry animations
    Animated.parallel([
      createFadeAnimation(fadeAnim, 1, ANIMATION_CONFIG.DURATION.SLOW),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Staggered animal rows
    Animated.sequence([
      Animated.delay(300),
      createFadeAnimation(row1Opacity, 1, ANIMATION_CONFIG.DURATION.NORMAL),
      Animated.delay(100),
      createFadeAnimation(row2Opacity, 1, ANIMATION_CONFIG.DURATION.NORMAL),
    ]).start();
    
    // Dragon pulse animation
    createPulseAnimation(dragonPulse).start();
  }, []);

  const handleLanguageChange = (lang: Language) => {
    playTap();
    setLanguage(lang);
  };

  const handleStart = () => {
    playTransition();
    // Button press animation
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onStart();
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background.dark} />
      
      {/* Language Selector */}
      <View style={styles.languageSelector}>
        <TouchableOpacity
          style={[
            styles.languageButton,
            language === 'en' && styles.languageButtonActive,
          ]}
          onPress={() => handleLanguageChange('en')}
          accessibilityRole="button"
          accessibilityLabel="English"
        >
          <Text style={[
            styles.languageText,
            language === 'en' && styles.languageTextActive,
          ]}>EN</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.languageButton,
            language === 'ta' && styles.languageButtonActive,
          ]}
          onPress={() => handleLanguageChange('ta')}
          accessibilityRole="button"
          accessibilityLabel="Tamil"
        >
          <Text style={[
            styles.languageText,
            language === 'ta' && styles.languageTextActive,
          ]}>தமிழ்</Text>
        </TouchableOpacity>
      </View>

      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Animated.Text 
          style={[
            styles.emoji,
            { transform: [{ scale: dragonPulse }] },
          ]}
        >
          🐲
        </Animated.Text>
        <Text style={styles.title}>{t.welcome.title}</Text>
        <Text style={styles.subtitle}>{t.welcome.subtitle}</Text>
        
        <Animated.View style={[styles.animalRow, { opacity: row1Opacity }]}>
          <Text style={styles.smallEmoji}>🐀</Text>
          <Text style={styles.smallEmoji}>🐂</Text>
          <Text style={styles.smallEmoji}>🐅</Text>
          <Text style={styles.smallEmoji}>🐇</Text>
          <Text style={styles.smallEmoji}>🐉</Text>
          <Text style={styles.smallEmoji}>🐍</Text>
        </Animated.View>
        <Animated.View style={[styles.animalRow, { opacity: row2Opacity }]}>
          <Text style={styles.smallEmoji}>🐴</Text>
          <Text style={styles.smallEmoji}>🐐</Text>
          <Text style={styles.smallEmoji}>🐒</Text>
          <Text style={styles.smallEmoji}>🐓</Text>
          <Text style={styles.smallEmoji}>🐕</Text>
          <Text style={styles.smallEmoji}>🐖</Text>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity
            style={styles.button}
            onPress={handleStart}
            accessibilityRole="button"
            accessibilityLabel="Start Quiz"
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>{t.welcome.startButton}</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  languageSelector: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: spacing.md,
    gap: spacing.sm,
  },
  languageButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.background.light,
  },
  languageButtonActive: {
    backgroundColor: colors.primary,
  },
  languageText: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
  languageTextActive: {
    color: colors.text.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  emoji: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: typography.fontSize.md,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: typography.fontSize.md * typography.lineHeight.relaxed,
    paddingHorizontal: spacing.md,
  },
  animalRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  smallEmoji: {
    fontSize: 28,
    marginHorizontal: 6,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: borderRadius.full,
    marginTop: spacing.xl,
    ...shadows.glow(colors.primary),
  },
  buttonText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
});

export default WelcomeScreen;
