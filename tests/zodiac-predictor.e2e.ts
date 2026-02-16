/**
 * Unit Tests: Zodiac Predictor Logic
 * 
 * Tests for the algorithm that maps quiz answers to zodiac animals.
 * 
 * HIGH Priority:
 * - Test 11: Different answer combinations yield different animals
 * - Test 16: All 12 zodiac animals are reachable
 */

// Jest test - no import needed for describe/it/expect
import { predictZodiacAnimal, calculatePersonalityScores } from '../src/logic/zodiacPredictor';
import { zodiacAnimals, ZODIAC_ANIMALS } from '../src/data/zodiacAnimals';
import { questions } from '../src/data/questions';

describe('Zodiac Predictor Logic', () => {
  describe('predictZodiacAnimal function', () => {
    it('should return a valid zodiac animal for any answer combination', () => {
      const answers = [0, 0, 0, 0, 0];
      const result = predictZodiacAnimal(answers);
      
      expect(result).toBeDefined();
      expect(zodiacAnimals.map(a => a.name)).toContain(result.name);
    });

    it('should return a ZodiacAnimal object with required properties', () => {
      const answers = [1, 2, 3, 0, 1];
      const result = predictZodiacAnimal(answers);
      
      expect(result).toHaveProperty('name');
      expect(result).toHaveProperty('emoji');
      expect(result).toHaveProperty('traits');
      expect(result).toHaveProperty('description');
      expect(result).toHaveProperty('element');
      expect(result).toHaveProperty('compatibleWith');
    });

    it('should handle edge case with all minimum answers (0s)', () => {
      const answers = [0, 0, 0, 0, 0];
      expect(() => predictZodiacAnimal(answers)).not.toThrow();
    });

    it('should handle edge case with all maximum answers (3s)', () => {
      const answers = [3, 3, 3, 3, 3];
      expect(() => predictZodiacAnimal(answers)).not.toThrow();
    });

    it('should be deterministic - same answers always yield same result', () => {
      const answers = [1, 3, 2, 0, 2];
      
      const result1 = predictZodiacAnimal(answers);
      const result2 = predictZodiacAnimal(answers);
      const result3 = predictZodiacAnimal(answers);
      
      expect(result1.name).toBe(result2.name);
      expect(result2.name).toBe(result3.name);
    });

    it('should accept exactly 5 answers', () => {
      expect(() => predictZodiacAnimal([0, 0, 0, 0, 0])).not.toThrow();
    });

    it('should throw error if less than 5 answers provided', () => {
      expect(() => predictZodiacAnimal([0, 0, 0, 0])).toThrow();
    });

    it('should throw error if more than 5 answers provided', () => {
      expect(() => predictZodiacAnimal([0, 0, 0, 0, 0, 0])).toThrow();
    });

    it('should throw error if answer is out of range', () => {
      expect(() => predictZodiacAnimal([0, 0, 5, 0, 0])).toThrow();
      expect(() => predictZodiacAnimal([0, -1, 0, 0, 0])).toThrow();
    });
  });

  describe('All 12 zodiac animals are reachable', () => {
    it('should have exactly 12 zodiac animals defined', () => {
      expect(zodiacAnimals).toHaveLength(12);
    });

    it('should include all traditional Chinese zodiac animals', () => {
      const expectedAnimals = [
        'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake',
        'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'
      ];
      
      const actualAnimals = zodiacAnimals.map(a => a.name);
      
      expectedAnimals.forEach(animal => {
        expect(actualAnimals).toContain(animal);
      });
    });

    it('should be possible to reach all 12 animals through different answer combinations', () => {
      const reachableAnimals = new Set<string>();
      
      // Generate all possible answer combinations (4^5 = 1024)
      for (let i = 0; i < 1024; i++) {
        const answers = [
          (i >> 0) & 3,
          (i >> 2) & 3,
          (i >> 4) & 3,
          (i >> 6) & 3,
          (i >> 8) & 3
        ];
        
        const result = predictZodiacAnimal(answers);
        reachableAnimals.add(result.name);
      }
      
      // All 12 animals should be reachable
      expect(reachableAnimals.size).toBe(12);
    });
  });

  describe('calculatePersonalityScores function', () => {
    it('should return scores for personality dimensions', () => {
      const answers = [0, 1, 2, 3, 0];
      const scores = calculatePersonalityScores(answers);
      
      expect(scores).toBeDefined();
      expect(typeof scores).toBe('object');
    });

    it('should calculate consistent scores for same answers', () => {
      const answers = [2, 1, 3, 0, 2];
      
      const scores1 = calculatePersonalityScores(answers);
      const scores2 = calculatePersonalityScores(answers);
      
      expect(scores1).toEqual(scores2);
    });

    it('should calculate different scores for different answers', () => {
      const answers1 = [0, 0, 0, 0, 0];
      const answers2 = [3, 3, 3, 3, 3];
      
      const scores1 = calculatePersonalityScores(answers1);
      const scores2 = calculatePersonalityScores(answers2);
      
      expect(scores1).not.toEqual(scores2);
    });
  });

  describe('Answer to animal mapping', () => {
    it('should map introverted/thoughtful answers to appropriate animals', () => {
      // Answers that suggest introversion and thoughtfulness
      // should map to animals like Snake, Rabbit, Goat
      const introvertedAnswers = [0, 0, 0, 0, 0]; // Assuming 0 = introverted options
      const result = predictZodiacAnimal(introvertedAnswers);
      
      // The result should be a valid animal (specific mapping depends on implementation)
      expect(zodiacAnimals.map(a => a.name)).toContain(result.name);
    });

    it('should map extroverted/bold answers to appropriate animals', () => {
      // Answers that suggest extroversion and boldness
      // should map to animals like Tiger, Dragon, Horse
      const extrovertedAnswers = [3, 3, 3, 3, 3]; // Assuming 3 = extroverted options
      const result = predictZodiacAnimal(extrovertedAnswers);
      
      expect(zodiacAnimals.map(a => a.name)).toContain(result.name);
    });

    it('should handle mixed personality answers', () => {
      const mixedAnswers = [0, 3, 1, 2, 2];
      const result = predictZodiacAnimal(mixedAnswers);
      
      expect(zodiacAnimals.map(a => a.name)).toContain(result.name);
    });
  });
});

describe('Questions Data Validation', () => {
  it('should have exactly 5 questions', () => {
    expect(questions).toHaveLength(5);
  });

  it('should have 4 answer options per question', () => {
    questions.forEach((question, index) => {
      expect(question.options).toHaveLength(4);
    });
  });

  it('should have unique question IDs', () => {
    const ids = questions.map(q => q.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(5);
  });

  it('should have question text for each question', () => {
    questions.forEach(question => {
      expect(question.text).toBeDefined();
      expect(question.text.length).toBeGreaterThan(10);
    });
  });

  it('should have answer text for each option', () => {
    questions.forEach(question => {
      question.options.forEach(option => {
        expect(option.text).toBeDefined();
        expect(option.text.length).toBeGreaterThan(0);
      });
    });
  });

  it('should have personality weights for each option', () => {
    questions.forEach(question => {
      question.options.forEach(option => {
        expect(option.weights).toBeDefined();
        expect(typeof option.weights).toBe('object');
      });
    });
  });
});

describe('Zodiac Animals Data Validation', () => {
  it('should have exactly 12 zodiac animals', () => {
    expect(zodiacAnimals).toHaveLength(12);
  });

  it('should have valid emojis for each animal', () => {
    const expectedEmojis = ['🐀', '🐂', '🐅', '🐇', '🐉', '🐍', '🐴', '🐐', '🐒', '🐓', '🐕', '🐖'];
    
    zodiacAnimals.forEach(animal => {
      expect(animal.emoji).toBeDefined();
      expect(expectedEmojis).toContain(animal.emoji);
    });
  });

  it('should have at least 2 traits per animal', () => {
    zodiacAnimals.forEach(animal => {
      expect(animal.traits.length).toBeGreaterThanOrEqual(2);
    });
  });

  it('should have descriptions for all animals', () => {
    zodiacAnimals.forEach(animal => {
      expect(animal.description).toBeDefined();
      expect(animal.description.length).toBeGreaterThan(20);
    });
  });

  it('should have valid elements (Wood, Fire, Earth, Metal, Water)', () => {
    const validElements = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
    
    zodiacAnimals.forEach(animal => {
      expect(validElements).toContain(animal.element);
    });
  });

  it('should have compatible animals listed', () => {
    zodiacAnimals.forEach(animal => {
      expect(animal.compatibleWith).toBeDefined();
      expect(animal.compatibleWith.length).toBeGreaterThanOrEqual(1);
    });
  });

  it('should only list valid zodiac animals in compatible list', () => {
    const validNames = zodiacAnimals.map(a => a.name);
    
    zodiacAnimals.forEach(animal => {
      animal.compatibleWith.forEach(compatible => {
        expect(validNames).toContain(compatible);
      });
    });
  });
});
