/**
 * Type Definitions for Chinese Zodiac Quiz App
 */

// Zodiac Animal Types
export interface ZodiacAnimal {
  name: string;
  emoji: string;
  traits: string[];
  description: string;
  element: 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
  compatibleWith: string[];
}

// Question Types
export interface QuestionOption {
  text: string;
  weights: PersonalityWeights;
}

export interface Question {
  id: number;
  text: string;
  options: QuestionOption[];
}

// Personality Scoring
export interface PersonalityWeights {
  leadership?: number;
  creativity?: number;
  loyalty?: number;
  wisdom?: number;
  courage?: number;
  adaptability?: number;
}

export interface PersonalityScores {
  leadership: number;
  creativity: number;
  loyalty: number;
  wisdom: number;
  courage: number;
  adaptability: number;
}

// App State Types
export interface QuizState {
  currentQuestionIndex: number;
  answers: (number | null)[];
  isComplete: boolean;
  result: ZodiacAnimal | null;
}

// Screen Props Types
export interface WelcomeScreenProps {
  onStart: () => void;
}

export interface QuestionScreenProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onAnswer: (answerIndex: number) => void;
  onBack: () => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

export interface ResultScreenProps {
  animal: ZodiacAnimal;
  onRestart: () => void;
}

export interface ProgressBarProps {
  current: number;
  total: number;
}

export interface AnswerOptionProps {
  text: string;
  index: number;
  isSelected: boolean;
  onPress: (index: number) => void;
}

// Constants
export const ZODIAC_ANIMALS = [
  'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake',
  'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'
] as const;

export type ZodiacAnimalName = typeof ZODIAC_ANIMALS[number];
