/**
 * Result Screen Component
 * 
 * Displays the user's predicted Chinese zodiac animal with full details.
 * Features smooth animations and i18n support.
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Share,
  Animated,
} from 'react-native';
import { ResultScreenProps } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { useSound } from '../utils/sounds';
import { colors, spacing, borderRadius, typography, shadows } from '../theme';
import { createPulseAnimation, ANIMATION_CONFIG } from '../utils/animations';

const ResultScreen: React.FC<ResultScreenProps> = ({ animal, onRestart }) => {
  const { t, translateElement, translateAnimalName, language } = useLanguage();
  const { playTap, playSuccess, playTransition } = useSound();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const emojiPulse = useRef(new Animated.Value(1)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;
  
  // Staggered animations for sections
  const section1Opacity = useRef(new Animated.Value(0)).current;
  const section2Opacity = useRef(new Animated.Value(0)).current;
  const section3Opacity = useRef(new Animated.Value(0)).current;
  const section4Opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    playSuccess();
    
    // Main entry animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: ANIMATION_CONFIG.DURATION.NORMAL,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Staggered section animations
    const delay = ANIMATION_CONFIG.DURATION.NORMAL;
    Animated.stagger(150, [
      Animated.timing(section1Opacity, {
        toValue: 1,
        duration: ANIMATION_CONFIG.DURATION.NORMAL,
        delay: delay,
        useNativeDriver: true,
      }),
      Animated.timing(section2Opacity, {
        toValue: 1,
        duration: ANIMATION_CONFIG.DURATION.NORMAL,
        useNativeDriver: true,
      }),
      Animated.timing(section3Opacity, {
        toValue: 1,
        duration: ANIMATION_CONFIG.DURATION.NORMAL,
        useNativeDriver: true,
      }),
      Animated.timing(section4Opacity, {
        toValue: 1,
        duration: ANIMATION_CONFIG.DURATION.NORMAL,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Emoji pulse
    createPulseAnimation(emojiPulse).start();
  }, []);

  const handleShare = async () => {
    playTap();
    const translatedName = translateAnimalName(animal.name);
    const animalData = t.zodiacAnimals[animal.name];
    const traits = animalData?.traits || animal.traits;
    
    try {
      await Share.share({
        message: language === 'ta' 
          ? `என் சீன ராசியை கண்டுபிடித்தேன்! நான் ஒரு ${animal.emoji} ${translatedName}! என் குணங்கள்: ${traits.join(', ')}. உங்களுடையதை கண்டுபிடிக்க வினாடி வினா எடுங்கள்!`
          : `I just discovered my Chinese Zodiac sign! I'm a ${animal.emoji} ${animal.name}! My traits: ${traits.join(', ')}. Take the quiz to find yours!`,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const handleRestart = () => {
    playTransition();
    onRestart();
  };

  // Get translated content
  const translatedName = translateAnimalName(animal.name);
  const translatedElement = translateElement(animal.element);
  const animalData = t.zodiacAnimals[animal.name];
  const traits = animalData?.traits || animal.traits;
  const description = animalData?.description || animal.description;

  return (
    <SafeAreaView style={styles.container} testID="result-screen">
      <StatusBar barStyle="light-content" backgroundColor={colors.background.dark} />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
            alignItems: 'center',
          }}
        >
          <Text style={styles.header}>{t.result.title}</Text>
          <Text style={styles.subHeader}>{t.result.subtitle}</Text>

          {/* Animal Display */}
          <View testID="result-animal" style={styles.animalContainer}>
            <Animated.Text 
              testID="result-animal-emoji" 
              style={[
                styles.animalEmoji,
                { transform: [{ scale: emojiPulse }] },
              ]}
            >
              {animal.emoji}
            </Animated.Text>
            <Text testID="result-animal-name" style={styles.animalName}>
              {translatedName}
            </Text>
          </View>
        </Animated.View>

        {/* Element */}
        <Animated.View style={[styles.elementContainer, { opacity: section1Opacity }]}>
          <Text style={styles.elementLabel}>{t.result.element}</Text>
          <View style={[styles.elementBadge, { backgroundColor: colors.elements[animal.element] + '30' }]}>
            <View style={[styles.elementDot, { backgroundColor: colors.elements[animal.element] }]} />
            <Text 
              testID="result-animal-element" 
              style={[styles.elementValue, { color: colors.elements[animal.element] }]}
            >
              {translatedElement}
            </Text>
          </View>
        </Animated.View>

        {/* Traits */}
        <Animated.View style={[styles.section, { opacity: section2Opacity }]}>
          <Text style={styles.sectionTitle}>{t.result.traits}</Text>
          <View testID="result-animal-traits" style={styles.traitsContainer}>
            {traits.map((trait: string, index: number) => (
              <View key={index} style={styles.traitBadge}>
                <Text style={styles.traitText}>{trait}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Description */}
        <Animated.View style={[styles.section, { opacity: section3Opacity }]}>
          <Text style={styles.sectionTitle}>
            {t.result.about.replace('{animal}', translatedName)}
          </Text>
          <View style={styles.descriptionCard}>
            <Text testID="result-animal-description" style={styles.description}>
              {description}
            </Text>
          </View>
        </Animated.View>

        {/* Compatible Signs */}
        <Animated.View style={[styles.section, { opacity: section4Opacity }]}>
          <Text style={styles.sectionTitle}>{t.result.compatible}</Text>
          <View testID="result-compatible-signs" style={styles.compatibleContainer}>
            {animal.compatibleWith.map((sign, index) => (
              <View key={index} style={styles.compatibleBadge}>
                <Text style={styles.compatibleSign}>
                  {translateAnimalName(sign)}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View style={[styles.buttonsContainer, { opacity: section4Opacity }]}>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShare}
            accessibilityRole="button"
            accessibilityLabel="Share Result"
            activeOpacity={0.7}
          >
            <Text style={styles.shareButtonText}>{t.result.share}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.restartButton}
            onPress={handleRestart}
            accessibilityRole="button"
            accessibilityLabel="Try Again"
            activeOpacity={0.8}
          >
            <Text style={styles.restartButtonText}>{t.result.tryAgain}</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  scrollContent: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  header: {
    color: colors.primary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: spacing.md,
  },
  subHeader: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.lg,
    marginTop: spacing.sm,
  },
  animalContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  animalEmoji: {
    fontSize: 100,
    marginBottom: spacing.md,
  },
  animalName: {
    color: colors.text.primary,
    fontSize: typography.fontSize.huge,
    fontWeight: typography.fontWeight.bold,
  },
  elementContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  elementLabel: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.sm,
    marginRight: spacing.sm,
  },
  elementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
  },
  elementDot: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
  },
  elementValue: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
  },
  section: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.md,
  },
  traitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  traitBadge: {
    backgroundColor: colors.accents.purple,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
  },
  traitText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
  descriptionCard: {
    backgroundColor: colors.background.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  description: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.md,
    lineHeight: typography.fontSize.md * typography.lineHeight.relaxed,
  },
  compatibleContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  compatibleBadge: {
    backgroundColor: colors.background.light,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.primary + '50',
  },
  compatibleSign: {
    color: colors.primary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
  },
  buttonsContainer: {
    width: '100%',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  shareButton: {
    backgroundColor: colors.background.light,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.text.muted,
  },
  shareButtonText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
  },
  restartButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    ...shadows.glow(colors.primary),
  },
  restartButtonText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
  },
});

export default ResultScreen;
