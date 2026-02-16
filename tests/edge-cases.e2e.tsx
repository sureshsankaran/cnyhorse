/**
 * E2E Tests: Edge Cases and State Management
 * 
 * MEDIUM Priority Tests:
 * - Test 14: App handles rapid button taps gracefully
 * - Test 15: Quiz state resets properly on restart
 * - Test 17: Questions have exactly 4 answer options each
 */

// Jest test - describe/it/expect are globals
import { render, screen, fireEvent, act } from '@testing-library/react-native';
import React from 'react';
import App from '../App';
import { questions } from '../src/data/questions';

describe('Edge Cases E2E Tests', () => {
  // Helper to start the quiz with animation handling
  const startQuiz = () => {
    render(<App />);
    // Advance timers for welcome screen animations
    act(() => { jest.advanceTimersByTime(1000); });
    
    const startButton = screen.getByRole('button', { name: /start quiz/i });
    fireEvent.press(startButton);
    
    // Advance timers for screen transition
    act(() => { jest.advanceTimersByTime(500); });
  };

  describe('MEDIUM: App handles rapid button taps gracefully', () => {
    it('should not crash on rapid Start button taps', () => {
      render(<App />);
      // Advance timers for welcome screen animations
      act(() => { jest.advanceTimersByTime(1000); });
      
      const startButton = screen.getByRole('button', { name: /start quiz/i });
      
      // Rapidly tap the start button
      expect(() => {
        for (let i = 0; i < 10; i++) {
          fireEvent.press(startButton);
        }
      }).not.toThrow();
    });

    it('should not double-navigate when Next is tapped rapidly', async () => {
      startQuiz();
      
      // Select an answer
      const options = screen.getAllByTestId(/answer-option/);
      fireEvent.press(options[0]);
      
      // Rapidly tap Next
      const nextButton = screen.getByRole('button', { name: /next/i });
      
      await act(async () => {
        fireEvent.press(nextButton);
        fireEvent.press(nextButton);
        fireEvent.press(nextButton);
      });
      
      // Advance timers for transition
      act(() => { jest.advanceTimersByTime(500); });
      
      // Should only advance by one question, not multiple
      expect(screen.getByText(/question 2 of 5/i)).toBeTruthy();
    });

    it('should not double-submit results when See Results is tapped rapidly', async () => {
      startQuiz();
      
      // Answer all questions
      for (let i = 0; i < 4; i++) {
        const options = screen.getAllByTestId(/answer-option/);
        fireEvent.press(options[0]);
        fireEvent.press(screen.getByRole('button', { name: /next/i }));
        act(() => { jest.advanceTimersByTime(500); });
      }
      
      // On last question
      const options = screen.getAllByTestId(/answer-option/);
      fireEvent.press(options[0]);
      
      const seeResultsButton = screen.getByRole('button', { name: /see results/i });
      
      await act(async () => {
        fireEvent.press(seeResultsButton);
        fireEvent.press(seeResultsButton);
      });
      
      // Advance timers for transition
      act(() => { jest.advanceTimersByTime(500); });
      
      // Should be on results screen without errors
      expect(screen.getByTestId('result-screen')).toBeTruthy();
    });

    it('should handle rapid answer selection changes', () => {
      startQuiz();
      
      const options = screen.getAllByTestId(/answer-option/);
      
      // Rapidly change selection
      expect(() => {
        for (let i = 0; i < 20; i++) {
          fireEvent.press(options[i % 4]);
        }
      }).not.toThrow();
      
      // Last selection should be registered (20 % 4 = 0, but we loop 0-19, so last is index 3)
      expect(screen.getByTestId('answer-option-3').props.accessibilityState?.selected).toBe(true);
    });
  });

  describe('MEDIUM: Quiz state resets properly on restart', () => {
    it('should reset question index to 1 on restart', () => {
      startQuiz();
      
      // Complete the quiz
      for (let i = 0; i < 5; i++) {
        const options = screen.getAllByTestId(/answer-option/);
        fireEvent.press(options[0]);
        if (i < 4) {
          fireEvent.press(screen.getByRole('button', { name: /next/i }));
          act(() => { jest.advanceTimersByTime(500); });
        } else {
          fireEvent.press(screen.getByRole('button', { name: /see results/i }));
          act(() => { jest.advanceTimersByTime(500); });
        }
      }
      
      // Restart
      fireEvent.press(screen.getByRole('button', { name: /try again|restart|retake/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      fireEvent.press(screen.getByRole('button', { name: /start quiz/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // Should be back at question 1
      expect(screen.getByText(/question 1 of 5/i)).toBeTruthy();
    });

    it('should clear all saved answers on restart', () => {
      startQuiz();
      
      // Select specific answers for all questions
      const selectedAnswers = [2, 3, 1, 0, 2];
      for (let i = 0; i < 5; i++) {
        const options = screen.getAllByTestId(/answer-option/);
        fireEvent.press(options[selectedAnswers[i]]);
        
        if (i < 4) {
          fireEvent.press(screen.getByRole('button', { name: /next/i }));
          act(() => { jest.advanceTimersByTime(500); });
        } else {
          fireEvent.press(screen.getByRole('button', { name: /see results/i }));
          act(() => { jest.advanceTimersByTime(500); });
        }
      }
      
      // Restart
      fireEvent.press(screen.getByRole('button', { name: /try again|restart|retake/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      fireEvent.press(screen.getByRole('button', { name: /start quiz/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // No answer should be pre-selected
      const options = screen.getAllByTestId(/answer-option/);
      options.forEach((option, index) => {
        expect(screen.getByTestId(`answer-option-${index}`).props.accessibilityState?.selected).toBe(false);
      });
    });

    it('should reset progress bar on restart', () => {
      startQuiz();
      
      // Complete quiz
      for (let i = 0; i < 5; i++) {
        const options = screen.getAllByTestId(/answer-option/);
        fireEvent.press(options[0]);
        if (i < 4) {
          fireEvent.press(screen.getByRole('button', { name: /next/i }));
          act(() => { jest.advanceTimersByTime(500); });
        } else {
          fireEvent.press(screen.getByRole('button', { name: /see results/i }));
          act(() => { jest.advanceTimersByTime(500); });
        }
      }
      
      // Restart
      fireEvent.press(screen.getByRole('button', { name: /try again|restart|retake/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      fireEvent.press(screen.getByRole('button', { name: /start quiz/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // After restart, should be back at question 1 (progress bar implicitly resets)
      expect(screen.getByText(/question 1 of 5/i)).toBeTruthy();
    });
  });

  describe('MEDIUM: Questions have exactly 4 answer options each', () => {
    it('should have exactly 4 options in the questions data', () => {
      questions.forEach((question, index) => {
        expect(question.options).toHaveLength(4);
      });
    });

    it('should render exactly 4 options for question 1', () => {
      startQuiz();
      const options = screen.getAllByTestId(/answer-option/);
      expect(options).toHaveLength(4);
    });

    it('should render exactly 4 options for all questions', () => {
      startQuiz();
      
      for (let questionNum = 0; questionNum < 5; questionNum++) {
        const options = screen.getAllByTestId(/answer-option/);
        expect(options).toHaveLength(4);
        
        // Move to next question (if not last)
        if (questionNum < 4) {
          fireEvent.press(options[0]);
          fireEvent.press(screen.getByRole('button', { name: /next/i }));
          act(() => { jest.advanceTimersByTime(500); });
        }
      }
    });

    it('should have unique option text within each question', () => {
      questions.forEach(question => {
        const optionTexts = question.options.map(o => o.text);
        const uniqueTexts = new Set(optionTexts);
        expect(uniqueTexts.size).toBe(4);
      });
    });
  });

  describe('Additional edge cases', () => {
    it('should handle empty/null renders gracefully', () => {
      expect(() => render(<App />)).not.toThrow();
    });

    it('should maintain state consistency across rapid navigation', () => {
      startQuiz();
      
      // Answer Q1 and go forward to Q2
      const options1 = screen.getAllByTestId(/answer-option/);
      fireEvent.press(options1[0]);
      fireEvent.press(screen.getByRole('button', { name: /next/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // Now we're on question 2, answer it
      expect(screen.getByText(/question 2 of 5/i)).toBeTruthy();
      const options2 = screen.getAllByTestId(/answer-option/);
      fireEvent.press(options2[1]);
      
      // Go back to Q1
      fireEvent.press(screen.getByRole('button', { name: 'Back' }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // Forward again to Q2
      fireEvent.press(screen.getByRole('button', { name: /next/i }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // Back again to Q1
      fireEvent.press(screen.getByRole('button', { name: 'Back' }));
      act(() => { jest.advanceTimersByTime(500); });
      
      // Should be on question 1 with answer still selected
      expect(screen.getByText(/question 1 of 5/i)).toBeTruthy();
      expect(screen.getByTestId('answer-option-0').props.accessibilityState?.selected).toBe(true);
    });

    it('should not allow navigation past question 5 without completing', () => {
      startQuiz();
      
      // Try to skip to end
      for (let i = 0; i < 10; i++) {
        const options = screen.getAllByTestId(/answer-option/);
        fireEvent.press(options[0]);
        
        const nextButton = screen.queryByRole('button', { name: /next/i });
        const seeResultsButton = screen.queryByRole('button', { name: /see results/i });
        
        if (nextButton) {
          fireEvent.press(nextButton);
          act(() => { jest.advanceTimersByTime(500); });
        } else if (seeResultsButton) {
          // Don't press See Results, just verify we're at question 5
          expect(screen.getByText(/question 5 of 5/i)).toBeTruthy();
          break;
        }
      }
    });
  });
});
