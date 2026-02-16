/**
 * E2E Tests: App Launch and Welcome Screen
 * 
 * CRITICAL Tests:
 * - Test 1: App launches successfully
 * - Test 2: User can start the quiz
 */

// Jest test - describe/it/expect are globals
import { render, screen, fireEvent, act } from '@testing-library/react-native';
import React from 'react';
import App from '../App';
import WelcomeScreen from '../src/components/WelcomeScreen';
import { LanguageProvider } from '../src/i18n/LanguageContext';

// Wrapper for WelcomeScreen tests
const WelcomeScreenWrapper: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <LanguageProvider>
    <WelcomeScreen onStart={onStart} />
  </LanguageProvider>
);

describe('App Launch E2E Tests', () => {
  describe('CRITICAL: App launches successfully', () => {
    it('should render the app without crashing', () => {
      // Test 1: Verify app renders without errors
      expect(() => render(<App />)).not.toThrow();
    });

    it('should display the welcome screen on initial load', () => {
      render(<App />);
      
      // Advance timers for animations
      act(() => { jest.advanceTimersByTime(1000); });
      
      // Verify welcome screen elements are visible
      expect(screen.getByText(/discover your chinese zodiac/i)).toBeTruthy();
    });

    it('should show the app title on welcome screen', () => {
      render(<WelcomeScreenWrapper onStart={() => {}} />);
      
      // Advance timers for animations
      act(() => { jest.advanceTimersByTime(1000); });
      
      // Verify title is displayed
      expect(screen.getByText(/discover your chinese zodiac/i)).toBeTruthy();
    });

    it('should display a Start Quiz button', () => {
      render(<WelcomeScreenWrapper onStart={() => {}} />);
      
      // Advance timers for animations
      act(() => { jest.advanceTimersByTime(1000); });
      
      // Verify Start Quiz button exists
      const startButton = screen.getByRole('button', { name: /start quiz/i });
      expect(startButton).toBeTruthy();
    });

    it('should show a brief description of the quiz', () => {
      render(<WelcomeScreenWrapper onStart={() => {}} />);
      
      // Advance timers for animations
      act(() => { jest.advanceTimersByTime(1000); });
      
      // Verify description text exists
      expect(screen.getByText(/answer 5 questions/i)).toBeTruthy();
    });
  });

  describe('CRITICAL: User can start the quiz', () => {
    it('should call onStart when Start Quiz button is pressed', () => {
      const mockOnStart = jest.fn();
      render(<WelcomeScreenWrapper onStart={mockOnStart} />);
      
      // Advance timers for animations
      act(() => { jest.advanceTimersByTime(1000); });
      
      const startButton = screen.getByRole('button', { name: /start quiz/i });
      fireEvent.press(startButton);
      
      // Advance timers for button animation
      act(() => { jest.advanceTimersByTime(300); });
      
      expect(mockOnStart).toHaveBeenCalledTimes(1);
    });

    it('should navigate to question screen after pressing Start Quiz', () => {
      render(<App />);
      
      // Advance timers for initial animations
      act(() => { jest.advanceTimersByTime(1000); });
      
      const startButton = screen.getByRole('button', { name: /start quiz/i });
      fireEvent.press(startButton);
      
      // Advance timers for screen transition
      act(() => { jest.advanceTimersByTime(500); });
      
      // Verify we're now on the question screen
      expect(screen.getByText(/question 1/i)).toBeTruthy();
    });

    it('should display the first question after starting', () => {
      render(<App />);
      
      // Advance timers for initial animations
      act(() => { jest.advanceTimersByTime(1000); });
      
      const startButton = screen.getByRole('button', { name: /start quiz/i });
      fireEvent.press(startButton);
      
      // Advance timers for screen transition
      act(() => { jest.advanceTimersByTime(500); });
      
      // Verify question content is displayed
      expect(screen.getByTestId('question-text')).toBeTruthy();
    });
  });
});
