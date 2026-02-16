/**
 * Question Screen Component
 * 
 * Displays a quiz question with answer options and navigation.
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
  Animated,
  Dimensions,
} from 'react-native';
import { QuestionScreenProps } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { useSound } from '../utils/sounds';
import { colors, spacing, borderRadius, typography, shadows } from '../theme';
import ProgressBar from './ProgressBar';
import AnswerOption from './AnswerOption';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const QuestionScreen: React.FC<QuestionScreenProps> = ({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  onAnswer,
  onBack,
  onNext,
  isLastQuestion,
}) => {
  const { t, language } = useLanguage();
  const { playTap, playSelect, playBack, playTransition } = useSound();
  
  // Prevent double-tap issues
  const isNavigating = useRef(false);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  
  // Track previous index for slide direction
  const prevIndexRef = useRef(currentIndex);

  useEffect(() => {
    // Reset and animate on question change
    const isGoingForward = currentIndex > prevIndexRef.current;
    prevIndexRef.current = currentIndex;
    
    // Reset position
    fadeAnim.setValue(0);
    slideAnim.setValue(isGoingForward ? 30 : -30);
    
    // Animate in
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentIndex]);

  const handleAnswer = (answerIndex: number) => {
    playSelect();
    onAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null || isNavigating.current) return;
    isNavigating.current = true;
    playTransition();
    
    // Button press animation
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start();
    
    onNext();
    // Reset after a short delay
    setTimeout(() => {
      isNavigating.current = false;
    }, 300);
  };

  const handleBack = () => {
    if (isNavigating.current) return;
    isNavigating.current = true;
    playBack();
    onBack();
    setTimeout(() => {
      isNavigating.current = false;
    }, 300);
  };

  const isNextDisabled = selectedAnswer === null;
  
  // Get translated question text
  const questionText = t.questions[currentIndex]?.text || question.text;
  const optionTexts = t.questions[currentIndex]?.options || question.options.map(o => o.text);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background.dark} />
      
      {/* Progress Section */}
      <View style={styles.progressSection}>
        <Text style={styles.questionNumber}>
          {t.quiz.questionOf
            .replace('{current}', String(currentIndex + 1))
            .replace('{total}', String(totalQuestions))}
        </Text>
        <ProgressBar current={currentIndex + 1} total={totalQuestions} />
      </View>

      {/* Question Section */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateX: slideAnim }],
          }}
        >
          <Text testID="question-text" style={styles.questionText}>
            {questionText}
          </Text>

          {/* Answer Options */}
          <View style={styles.optionsContainer}>
            {question.options.map((_, index) => (
              <AnswerOption
                key={index}
                text={optionTexts[index]}
                index={index}
                isSelected={selectedAnswer === index}
                onPress={handleAnswer}
              />
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={styles.navigationContainer}>
        {currentIndex > 0 ? (
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Back"
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>{t.quiz.back}</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.backButtonPlaceholder} />
        )}

        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity
            style={[
              styles.nextButton,
              isNextDisabled && styles.nextButtonDisabled,
            ]}
            onPress={handleNext}
            disabled={isNextDisabled}
            accessibilityRole="button"
            accessibilityLabel={isLastQuestion ? 'See Results' : 'Next'}
            accessibilityState={{ disabled: isNextDisabled }}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.nextButtonText,
                isNextDisabled && styles.nextButtonTextDisabled,
              ]}
            >
              {isLastQuestion ? t.quiz.seeResults : t.quiz.next}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  progressSection: {
    paddingTop: spacing.md,
  },
  questionNumber: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingTop: spacing.md,
  },
  questionText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    lineHeight: typography.fontSize.xl * typography.lineHeight.normal,
    marginBottom: spacing.xl,
  },
  optionsContainer: {
    marginBottom: spacing.lg,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background.dark,
  },
  backButton: {
    paddingVertical: spacing.md - 2,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.background.light,
  },
  backButtonPlaceholder: {
    width: 80,
  },
  backButtonText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
  },
  nextButton: {
    paddingVertical: spacing.md - 2,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.primary,
    ...shadows.glow(colors.primary),
  },
  nextButtonDisabled: {
    backgroundColor: colors.background.light,
    ...shadows.small,
    shadowOpacity: 0,
  },
  nextButtonText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
  },
  nextButtonTextDisabled: {
    color: colors.text.muted,
  },
});

export default QuestionScreen;
