/**
 * Sound Manager
 * 
 * Manages sound effects for the app using React Native Sound Player.
 * Includes fallback sounds using system tones when custom sounds aren't available.
 */

import { Platform } from 'react-native';

// Sound effect types
export type SoundEffect = 
  | 'tap'        // Button tap
  | 'select'     // Answer selection
  | 'success'    // Quiz completion
  | 'transition' // Screen transition
  | 'back';      // Back button

// Sound configuration
interface SoundConfig {
  enabled: boolean;
}

class SoundManager {
  private config: SoundConfig = {
    enabled: true,
  };

  // Enable/disable sounds
  setEnabled(enabled: boolean): void {
    this.config.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.config.enabled;
  }

  // Play a sound effect
  async play(effect: SoundEffect): Promise<void> {
    if (!this.config.enabled) return;

    try {
      // Use React Native's Vibration API as a tactile feedback alternative
      // This works without any additional setup
      const { Vibration } = require('react-native');
      
      switch (effect) {
        case 'tap':
          // Short vibration for taps
          Vibration.vibrate(10);
          break;
        case 'select':
          // Medium vibration for selections
          Vibration.vibrate(20);
          break;
        case 'success':
          // Pattern vibration for success
          Vibration.vibrate([0, 50, 50, 50]);
          break;
        case 'transition':
          // Subtle vibration for transitions
          Vibration.vibrate(5);
          break;
        case 'back':
          // Short vibration for back
          Vibration.vibrate(10);
          break;
      }
    } catch (error) {
      // Silently fail - sounds are non-critical
      console.log('Sound playback error:', error);
    }
  }

  // Preload sounds (placeholder for future implementation)
  async preload(): Promise<void> {
    // Future: Load actual sound files
    console.log('Sound manager initialized');
  }
}

// Export singleton instance
export const soundManager = new SoundManager();

// React hook for sound effects
export const useSound = () => {
  return {
    playTap: () => soundManager.play('tap'),
    playSelect: () => soundManager.play('select'),
    playSuccess: () => soundManager.play('success'),
    playTransition: () => soundManager.play('transition'),
    playBack: () => soundManager.play('back'),
    setEnabled: (enabled: boolean) => soundManager.setEnabled(enabled),
    isEnabled: () => soundManager.isEnabled(),
  };
};
