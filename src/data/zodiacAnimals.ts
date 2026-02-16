/**
 * Zodiac Animals Data
 * 
 * Contains all 12 Chinese zodiac animals with their characteristics.
 */

import { ZodiacAnimal } from '../types';

export const ZODIAC_ANIMALS = [
  'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake',
  'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'
] as const;

export const zodiacAnimals: ZodiacAnimal[] = [
  {
    name: 'Rat',
    emoji: '🐀',
    traits: ['Quick-witted', 'Resourceful', 'Versatile', 'Kind'],
    description: 'Rats are clever and quick thinkers who are successful but content with a quiet and peaceful life. They are charming and can easily attract others with their wit and intelligence.',
    element: 'Water',
    compatibleWith: ['Dragon', 'Monkey', 'Ox']
  },
  {
    name: 'Ox',
    emoji: '🐂',
    traits: ['Diligent', 'Dependable', 'Strong', 'Determined'],
    description: 'Oxen are known for their diligence, dependability, and strength. They are honest, earnest, and patient, with a strong devotion to work and family.',
    element: 'Earth',
    compatibleWith: ['Rat', 'Snake', 'Rooster']
  },
  {
    name: 'Tiger',
    emoji: '🐅',
    traits: ['Brave', 'Confident', 'Competitive', 'Unpredictable'],
    description: 'Tigers are natural leaders who are brave, competitive, and confident. They are charming and well-liked by others, though they can be impetuous and restless.',
    element: 'Wood',
    compatibleWith: ['Dragon', 'Horse', 'Pig']
  },
  {
    name: 'Rabbit',
    emoji: '🐇',
    traits: ['Gentle', 'Elegant', 'Alert', 'Responsible'],
    description: 'Rabbits are gentle, quiet, and elegant. They are kind-hearted, friendly, and sensitive, with a good memory and a strong sense of responsibility.',
    element: 'Wood',
    compatibleWith: ['Goat', 'Monkey', 'Dog', 'Pig']
  },
  {
    name: 'Dragon',
    emoji: '🐉',
    traits: ['Confident', 'Ambitious', 'Intelligent', 'Enthusiastic'],
    description: 'Dragons are natural leaders who are not afraid to take risks. They are energetic, ambitious, and intelligent, with a magnetic personality that draws others to them.',
    element: 'Earth',
    compatibleWith: ['Rat', 'Tiger', 'Snake', 'Monkey', 'Rooster']
  },
  {
    name: 'Snake',
    emoji: '🐍',
    traits: ['Wise', 'Intuitive', 'Elegant', 'Attentive'],
    description: 'Snakes are wise, intuitive, and sophisticated. They are analytical thinkers who prefer to work alone and have a natural elegance that makes them attractive to others.',
    element: 'Fire',
    compatibleWith: ['Dragon', 'Rooster', 'Ox']
  },
  {
    name: 'Horse',
    emoji: '🐴',
    traits: ['Energetic', 'Free-spirited', 'Warm-hearted', 'Enthusiastic'],
    description: 'Horses are energetic, free-spirited, and warm-hearted. They are active, animated, and love being in crowds. Their enthusiasm and cheerfulness are infectious.',
    element: 'Fire',
    compatibleWith: ['Tiger', 'Goat', 'Rabbit']
  },
  {
    name: 'Goat',
    emoji: '🐐',
    traits: ['Calm', 'Creative', 'Gentle', 'Sympathetic'],
    description: 'Goats are calm, gentle, and creative. They have a strong sense of kindness and justice, and prefer to be in groups rather than alone. They are artistic and have good taste.',
    element: 'Earth',
    compatibleWith: ['Rabbit', 'Horse', 'Pig']
  },
  {
    name: 'Monkey',
    emoji: '🐒',
    traits: ['Clever', 'Curious', 'Playful', 'Witty'],
    description: 'Monkeys are clever, curious, and mischievous. They are fast learners who can master anything they set their minds to. Their wit and charm make them entertaining companions.',
    element: 'Metal',
    compatibleWith: ['Rat', 'Dragon', 'Rabbit']
  },
  {
    name: 'Rooster',
    emoji: '🐓',
    traits: ['Observant', 'Hardworking', 'Courageous', 'Talented'],
    description: 'Roosters are observant, hardworking, and courageous. They are confident and talented, with excellent social skills. They take pride in their appearance and accomplishments.',
    element: 'Metal',
    compatibleWith: ['Ox', 'Snake', 'Dragon']
  },
  {
    name: 'Dog',
    emoji: '🐕',
    traits: ['Loyal', 'Honest', 'Prudent', 'Kind'],
    description: 'Dogs are loyal, honest, and kind. They are reliable friends who value loyalty and honesty above all else. They have a strong sense of justice and are always ready to help others.',
    element: 'Earth',
    compatibleWith: ['Rabbit', 'Tiger', 'Horse']
  },
  {
    name: 'Pig',
    emoji: '🐖',
    traits: ['Compassionate', 'Generous', 'Diligent', 'Sincere'],
    description: 'Pigs are compassionate, generous, and diligent. They have a beautiful personality and are blessed with good fortune. They are sincere and enjoy life to the fullest.',
    element: 'Water',
    compatibleWith: ['Tiger', 'Rabbit', 'Goat']
  }
];

export type { ZodiacAnimal };
