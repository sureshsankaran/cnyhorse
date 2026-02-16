/**
 * Test Setup and Configuration
 * 
 * This file sets up the testing environment for the Chinese Zodiac Quiz app.
 */

import '@testing-library/react-native/extend-expect';

// Mock Share API
jest.mock('react-native/Libraries/Share/Share', () => ({
  share: jest.fn().mockResolvedValue({ action: 'sharedAction' }),
}));

// Mock Vibration API
jest.mock('react-native/Libraries/Vibration/Vibration', () => ({
  vibrate: jest.fn(),
}));

// Global test utilities
declare global {
  var mockNavigate: jest.Mock;
}
global.mockNavigate = jest.fn();

// Use fake timers for navigation debounce handling
jest.useFakeTimers();

// Reset all mocks before each test
beforeEach(() => {
  jest.clearAllMocks();
});

// Suppress console warnings in tests (optional)
const originalWarn = console.warn;
const originalLog = console.log;
beforeAll(() => {
  console.warn = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('componentWillReceiveProps') ||
       args[0].includes('componentWillMount') ||
       args[0].includes('Animated'))
    ) {
      return;
    }
    originalWarn.apply(console, args);
  };
  
  // Suppress sound manager logs in tests
  console.log = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Sound') ||
       args[0].includes('sound'))
    ) {
      return;
    }
    originalLog.apply(console, args);
  };
});

afterAll(() => {
  console.warn = originalWarn;
  console.log = originalLog;
});
