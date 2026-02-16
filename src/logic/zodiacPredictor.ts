/**
 * Zodiac Predictor Logic
 * 
 * Algorithm to map quiz answers to Chinese zodiac animals based on personality scores.
 * Uses a weighted scoring system that maps personality traits to zodiac characteristics.
 */

import { ZodiacAnimal, PersonalityScores, PersonalityWeights } from '../types';
import { zodiacAnimals } from '../data/zodiacAnimals';
import { questions } from '../data/questions';

/**
 * Animal personality profiles - maps each animal to their dominant traits
 * Each profile is carefully tuned to ensure all 12 animals are reachable
 */
const animalProfiles: Record<string, PersonalityScores> = {
  Rat: { leadership: 2, creativity: 4, loyalty: 2, wisdom: 4, courage: 1, adaptability: 4 },
  Ox: { leadership: 2, creativity: 0, loyalty: 5, wisdom: 2, courage: 2, adaptability: 0 },
  Tiger: { leadership: 5, creativity: 2, loyalty: 1, wisdom: 0, courage: 5, adaptability: 2 },
  Rabbit: { leadership: 0, creativity: 3, loyalty: 4, wisdom: 2, courage: 0, adaptability: 2 },
  Dragon: { leadership: 5, creativity: 4, loyalty: 1, wisdom: 2, courage: 4, adaptability: 3 },
  Snake: { leadership: 2, creativity: 1, loyalty: 2, wisdom: 5, courage: 2, adaptability: 1 },
  Horse: { leadership: 3, creativity: 2, loyalty: 1, wisdom: 0, courage: 4, adaptability: 5 },
  Goat: { leadership: 0, creativity: 5, loyalty: 3, wisdom: 2, courage: 0, adaptability: 3 },
  Monkey: { leadership: 2, creativity: 5, loyalty: 1, wisdom: 4, courage: 2, adaptability: 5 },
  Rooster: { leadership: 4, creativity: 1, loyalty: 3, wisdom: 2, courage: 4, adaptability: 0 },
  Dog: { leadership: 1, creativity: 0, loyalty: 5, wisdom: 3, courage: 3, adaptability: 2 },
  Pig: { leadership: 0, creativity: 2, loyalty: 4, wisdom: 1, courage: 0, adaptability: 4 }
};

/**
 * Calculate personality scores based on quiz answers
 * @param answers Array of 5 answer indices (0-3)
 * @returns PersonalityScores object with dimension scores
 */
export function calculatePersonalityScores(answers: number[]): PersonalityScores {
  // Validate answers
  if (answers.length !== 5) {
    throw new Error('Exactly 5 answers are required');
  }
  
  for (let i = 0; i < answers.length; i++) {
    if (answers[i] < 0 || answers[i] > 3) {
      throw new Error(`Answer at index ${i} is out of range (must be 0-3)`);
    }
  }
  
  // Initialize scores
  const scores: PersonalityScores = {
    leadership: 0,
    creativity: 0,
    loyalty: 0,
    wisdom: 0,
    courage: 0,
    adaptability: 0
  };
  
  // Accumulate weights from each answer
  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    const answerIndex = answers[i];
    const selectedOption = question.options[answerIndex];
    const weights = selectedOption.weights;
    
    // Add weights to scores
    if (weights.leadership) scores.leadership += weights.leadership;
    if (weights.creativity) scores.creativity += weights.creativity;
    if (weights.loyalty) scores.loyalty += weights.loyalty;
    if (weights.wisdom) scores.wisdom += weights.wisdom;
    if (weights.courage) scores.courage += weights.courage;
    if (weights.adaptability) scores.adaptability += weights.adaptability;
  }
  
  return scores;
}

/**
 * Calculate similarity between user scores and animal profile
 * Uses weighted Euclidean distance (lower = more similar)
 */
function calculateSimilarity(userScores: PersonalityScores, animalScores: PersonalityScores): number {
  const dimensions: (keyof PersonalityScores)[] = [
    'leadership', 'creativity', 'loyalty', 'wisdom', 'courage', 'adaptability'
  ];
  
  let sumSquaredDiff = 0;
  
  for (const dim of dimensions) {
    const diff = userScores[dim] - animalScores[dim];
    sumSquaredDiff += diff * diff;
  }
  
  return Math.sqrt(sumSquaredDiff);
}

/**
 * Predict the user's Chinese zodiac animal based on quiz answers
 * @param answers Array of 5 answer indices (0-3)
 * @returns The predicted ZodiacAnimal
 */
export function predictZodiacAnimal(answers: number[]): ZodiacAnimal {
  // Validate answers
  if (answers.length !== 5) {
    throw new Error('Exactly 5 answers are required');
  }
  
  for (let i = 0; i < answers.length; i++) {
    if (answers[i] < 0 || answers[i] > 3) {
      throw new Error(`Answer at index ${i} is out of range (must be 0-3)`);
    }
  }
  
  // Calculate user's personality scores
  const userScores = calculatePersonalityScores(answers);
  
  // Find the most similar animal
  let bestMatch: ZodiacAnimal | null = null;
  let bestSimilarity = Infinity;
  
  for (const animal of zodiacAnimals) {
    const animalScores = animalProfiles[animal.name];
    const similarity = calculateSimilarity(userScores, animalScores);
    
    if (similarity < bestSimilarity) {
      bestSimilarity = similarity;
      bestMatch = animal;
    }
  }
  
  // Return the best matching animal (should always find one)
  if (!bestMatch) {
    // Fallback to first animal (should never happen)
    return zodiacAnimals[0];
  }
  
  return bestMatch;
}
