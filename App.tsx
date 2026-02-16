/**
 * Chinese Zodiac Quiz App
 * 
 * Main App component with state management, screen navigation,
 * language support, and smooth animations.
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import WelcomeScreen from './src/components/WelcomeScreen';
import QuestionScreen from './src/components/QuestionScreen';
import ResultScreen from './src/components/ResultScreen';
import { questions } from './src/data/questions';
import { predictZodiacAnimal } from './src/logic/zodiacPredictor';
import { ZodiacAnimal } from './src/types';
import { LanguageProvider } from './src/i18n/LanguageContext';
import { colors } from './src/theme';
import { soundManager } from './src/utils/sounds';

type Screen = 'welcome' | 'quiz' | 'result';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const AppContent: React.FC = () => {
  // Screen navigation state
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  
  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null, null, null]);
  const [result, setResult] = useState<ZodiacAnimal | null>(null);
  
  // Animation values for screen transitions
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  // Initialize sound manager
  useEffect(() => {
    soundManager.preload();
  }, []);

  // Animate screen transition
  const animateTransition = (callback: () => void, direction: 'forward' | 'back' = 'forward') => {
    const slideOut = direction === 'forward' ? -SCREEN_WIDTH * 0.3 : SCREEN_WIDTH * 0.3;
    const slideIn = direction === 'forward' ? SCREEN_WIDTH * 0.3 : -SCREEN_WIDTH * 0.3;
    
    // Fade out and slide
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: slideOut,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      callback();
      slideAnim.setValue(slideIn);
      
      // Fade in and slide back
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  // Start the quiz
  const handleStart = useCallback(() => {
    animateTransition(() => {
      setCurrentScreen('quiz');
      setCurrentQuestionIndex(0);
      setAnswers([null, null, null, null, null]);
      setResult(null);
    });
  }, []);

  // Handle answer selection
  const handleAnswer = useCallback((answerIndex: number) => {
    setAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[currentQuestionIndex] = answerIndex;
      return newAnswers;
    });
  }, [currentQuestionIndex]);

  // Navigate to next question or results
  const handleNext = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate result and show results screen
      const finalAnswers = answers.map(a => a ?? 0);
      const predictedAnimal = predictZodiacAnimal(finalAnswers);
      
      animateTransition(() => {
        setResult(predictedAnimal);
        setCurrentScreen('result');
      });
    }
  }, [currentQuestionIndex, answers]);

  // Navigate to previous question
  const handleBack = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  // Restart the quiz
  const handleRestart = useCallback(() => {
    animateTransition(() => {
      setCurrentScreen('welcome');
      setCurrentQuestionIndex(0);
      setAnswers([null, null, null, null, null]);
      setResult(null);
    }, 'back');
  }, []);

  // Render the appropriate screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;
      
      case 'quiz':
        return (
          <QuestionScreen
            question={questions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            selectedAnswer={answers[currentQuestionIndex]}
            onAnswer={handleAnswer}
            onBack={handleBack}
            onNext={handleNext}
            isLastQuestion={currentQuestionIndex === questions.length - 1}
          />
        );
      
      case 'result':
        if (!result) return null;
        return (
          <ResultScreen
            animal={result}
            onRestart={handleRestart}
          />
        );
      
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.screenContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateX: slideAnim }],
          },
        ]}
      >
        {renderScreen()}
      </Animated.View>
    </View>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  screenContainer: {
    flex: 1,
  },
});

export default App;
