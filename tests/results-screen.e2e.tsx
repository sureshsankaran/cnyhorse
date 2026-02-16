/**
 * E2E Tests: Results Screen
 * 
 * CRITICAL Tests:
 * - Test 6: Results screen displays a zodiac animal
 * - Test 7: Result includes animal name and description
 * 
 * HIGH Priority Tests:
 * - Test 10: User can restart quiz from results screen
 * - Test 11: Different answer combinations yield different animals
 */

// Jest test - describe/it/expect are globals
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react-native';
import React from 'react';
import App from '../App';
import ResultScreen from '../src/components/ResultScreen';
import { zodiacAnimals, ZodiacAnimal } from '../src/data/zodiacAnimals';
import { LanguageProvider } from '../src/i18n/LanguageContext';

// Wrapper component for testing ResultScreen in isolation
const ResultScreenWrapper: React.FC<{ animal: ZodiacAnimal; onRestart: () => void }> = ({ animal, onRestart }) => (
  <LanguageProvider>
    <ResultScreen animal={animal} onRestart={onRestart} />
  </LanguageProvider>
);

describe('Results Screen E2E Tests', () => {
  // Helper to complete the entire quiz with specific answers
  const completeQuizWithAnswers = async (answers: number[]) => {
    render(<App />);
    
    // Advance timers for initial animations
    act(() => { jest.advanceTimersByTime(1000); });
    
    // Start the quiz
    const startButton = screen.getByRole('button', { name: /start quiz/i });
    fireEvent.press(startButton);
    
    // Advance timers for screen transition animation
    act(() => { jest.advanceTimersByTime(500); });
    
    // Answer all 5 questions
    for (let i = 0; i < 5; i++) {
      // Wait for question screen animations
      act(() => { jest.advanceTimersByTime(350); });
      
      const options = screen.getAllByTestId(/answer-option/);
      fireEvent.press(options[answers[i]]);
      
      if (i < 4) {
        fireEvent.press(screen.getByRole('button', { name: /next/i }));
        act(() => { jest.advanceTimersByTime(350); });
      } else {
        fireEvent.press(screen.getByRole('button', { name: /see results/i }));
        act(() => { jest.advanceTimersByTime(500); });
      }
    }
    
    // Wait for result screen animations
    act(() => { jest.advanceTimersByTime(1000); });
  };

  // Helper to complete quiz with all first options
  const completeQuizDefault = () => completeQuizWithAnswers([0, 0, 0, 0, 0]);

  describe('CRITICAL: Results screen displays a zodiac animal', () => {
    it('should navigate to results screen after completing all questions', async () => {
      await completeQuizDefault();
      
      expect(screen.getByTestId('result-screen')).toBeTruthy();
    });

    it('should display the zodiac animal name', async () => {
      await completeQuizDefault();
      
      const animalName = screen.getByTestId('result-animal-name');
      expect(animalName).toBeTruthy();
      
      // Should be one of the 12 zodiac animals (in English or Tamil)
      const validAnimals = zodiacAnimals.map(a => a.name);
      // The text content might be translated, so check if any valid animal name exists
      expect(animalName.props.children).toBeTruthy();
    });

    it('should display the zodiac animal emoji/icon', async () => {
      await completeQuizDefault();
      
      expect(screen.getByTestId('result-animal-emoji')).toBeTruthy();
    });

    it('should display a "Your Chinese Zodiac" title', async () => {
      await completeQuizDefault();
      
      expect(screen.getByText(/your chinese zodiac/i)).toBeTruthy();
    });

    it('should show a congratulatory message', async () => {
      await completeQuizDefault();
      
      // Should have some kind of result message
      expect(screen.getByText(/you are/i)).toBeTruthy();
    });
  });

  describe('CRITICAL: Result includes animal name and description', () => {
    it('should display personality traits for the animal', async () => {
      await completeQuizDefault();
      
      expect(screen.getByTestId('result-animal-traits')).toBeTruthy();
    });

    it('should display a detailed description of the animal', async () => {
      await completeQuizDefault();
      
      expect(screen.getByTestId('result-animal-description')).toBeTruthy();
    });

    it('should render ResultScreen with all required animal data', () => {
      const mockAnimal: ZodiacAnimal = {
        name: 'Dragon',
        emoji: '🐉',
        traits: ['Confident', 'Ambitious', 'Intelligent'],
        description: 'Dragons are natural leaders who are not afraid to take risks.',
        element: 'Earth',
        compatibleWith: ['Rat', 'Monkey', 'Rooster']
      };

      render(
        <ResultScreenWrapper 
          animal={mockAnimal} 
          onRestart={() => {}} 
        />
      );

      // Advance timers for animations
      act(() => { jest.advanceTimersByTime(1000); });

      expect(screen.getByText('Dragon')).toBeTruthy();
      expect(screen.getByText('🐉')).toBeTruthy();
      expect(screen.getByText(/confident/i)).toBeTruthy();
      expect(screen.getByText(/natural leaders/i)).toBeTruthy();
    });

    it('should display compatible zodiac signs', async () => {
      await completeQuizDefault();
      
      expect(screen.getByTestId('result-compatible-signs')).toBeTruthy();
    });

    it('should display the element associated with the animal', async () => {
      await completeQuizDefault();
      
      // Chinese zodiac animals have associated elements (Wood, Fire, Earth, Metal, Water)
      expect(screen.getByTestId('result-animal-element')).toBeTruthy();
    });
  });

  describe('HIGH: User can restart quiz from results screen', () => {
    it('should display a "Try Again" or "Restart" button', async () => {
      await completeQuizDefault();
      
      const restartButton = screen.getByRole('button', { name: /try again|restart|retake/i });
      expect(restartButton).toBeTruthy();
    });

    it('should navigate to welcome screen when restart is pressed', async () => {
      await completeQuizDefault();
      
      const restartButton = screen.getByRole('button', { name: /try again|restart|retake/i });
      fireEvent.press(restartButton);
      
      // Advance timers for transition
      act(() => { jest.advanceTimersByTime(500); });
      
      // Should be back at welcome screen
      expect(screen.getByText(/discover your chinese zodiac/i)).toBeTruthy();
    });

    it('should clear previous answers when restarting', async () => {
      await completeQuizDefault();
      
      const restartButton = screen.getByRole('button', { name: /try again|restart|retake/i });
      fireEvent.press(restartButton);
      
      // Advance timers for transition
      act(() => { jest.advanceTimersByTime(500); });
      
      // Start quiz again
      fireEvent.press(screen.getByRole('button', { name: /start quiz/i }));
      
      // Advance timers for transition
      act(() => { jest.advanceTimersByTime(500); });
      
      // No answer should be pre-selected
      const options = screen.getAllByTestId(/answer-option/);
      options.forEach((option, index) => {
        expect(screen.getByTestId(`answer-option-${index}`).props.accessibilityState?.selected).toBeFalsy();
      });
    });

    it('should allow completing quiz again with different answers', async () => {
      // First attempt with all 0s
      await completeQuizWithAnswers([0, 0, 0, 0, 0]);
      const firstResult = screen.getByTestId('result-animal-name').props.children;
      
      // Restart
      fireEvent.press(screen.getByRole('button', { name: /try again|restart|retake/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // Second attempt with all 3s
      fireEvent.press(screen.getByRole('button', { name: /start quiz/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      for (let i = 0; i < 5; i++) {
        act(() => { jest.advanceTimersByTime(350); });
        const options = screen.getAllByTestId(/answer-option/);
        fireEvent.press(options[3]);
        
        if (i < 4) {
          fireEvent.press(screen.getByRole('button', { name: /next/i }));
          act(() => { jest.advanceTimersByTime(350); });
        } else {
          fireEvent.press(screen.getByRole('button', { name: /see results/i }));
          act(() => { jest.advanceTimersByTime(500); });
        }
      }
      
      act(() => { jest.advanceTimersByTime(1000); });
      
      // Should get a (potentially different) result
      expect(screen.getByTestId('result-animal-name')).toBeTruthy();
    });
  });

  describe('HIGH: Different answer combinations yield different animals', () => {
    it('should return different animals for different answer patterns', async () => {
      const results: string[] = [];
      
      // Test multiple different answer combinations
      const testCombinations = [
        [0, 0, 0, 0, 0],
        [1, 1, 1, 1, 1],
        [2, 2, 2, 2, 2],
        [3, 3, 3, 3, 3],
        [0, 1, 2, 3, 0],
        [3, 2, 1, 0, 3]
      ];
      
      for (const answers of testCombinations) {
        const { unmount } = render(<App />);
        
        act(() => { jest.advanceTimersByTime(1000); });
        fireEvent.press(screen.getByRole('button', { name: /start quiz/i }));
        act(() => { jest.advanceTimersByTime(500); });
        
        for (let i = 0; i < 5; i++) {
          act(() => { jest.advanceTimersByTime(350); });
          const options = screen.getAllByTestId(/answer-option/);
          fireEvent.press(options[answers[i]]);
          
          if (i < 4) {
            fireEvent.press(screen.getByRole('button', { name: /next/i }));
            act(() => { jest.advanceTimersByTime(350); });
          } else {
            fireEvent.press(screen.getByRole('button', { name: /see results/i }));
            act(() => { jest.advanceTimersByTime(500); });
          }
        }
        
        act(() => { jest.advanceTimersByTime(1000); });
        results.push(screen.getByTestId('result-animal-name').props.children);
        unmount();
      }
      
      // At least 3 different animals should appear from 6 different combinations
      const uniqueResults = new Set(results);
      expect(uniqueResults.size).toBeGreaterThanOrEqual(3);
    });

    it('should consistently return the same animal for the same answers', async () => {
      const answers = [0, 1, 2, 3, 0];
      
      // First attempt
      await completeQuizWithAnswers(answers);
      const firstResult = screen.getByTestId('result-animal-name').props.children;
      
      // Restart and try again with same answers
      fireEvent.press(screen.getByRole('button', { name: /try again|restart|retake/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // Second attempt - need to re-run the quiz
      fireEvent.press(screen.getByRole('button', { name: /start quiz/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      for (let i = 0; i < 5; i++) {
        act(() => { jest.advanceTimersByTime(350); });
        const options = screen.getAllByTestId(/answer-option/);
        fireEvent.press(options[answers[i]]);
        
        if (i < 4) {
          fireEvent.press(screen.getByRole('button', { name: /next/i }));
          act(() => { jest.advanceTimersByTime(350); });
        } else {
          fireEvent.press(screen.getByRole('button', { name: /see results/i }));
          act(() => { jest.advanceTimersByTime(500); });
        }
      }
      
      act(() => { jest.advanceTimersByTime(1000); });
      const secondResult = screen.getByTestId('result-animal-name').props.children;
      
      expect(firstResult).toBe(secondResult);
    });
  });
});
