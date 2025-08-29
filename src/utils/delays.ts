import { UI } from '@/constants';

/**
 * Common delay durations for consistent timing across the app
 */
export const DELAY_DURATIONS = {
  SCROLL: UI.ANIMATION.SCROLL_DELAY,
  STATE_RESET: UI.ANIMATION.DURATION_FAST,
  FOCUS_MANAGEMENT: UI.ANIMATION.DURATION_FAST,
  DEBOUNCE_DEFAULT: 300,
  THROTTLE_DEFAULT: 100,
} as const;

/**
 * Scroll-related delay utility
 * @param callback - Function to execute after scroll delay
 * @returns Cleanup function to cancel the timeout
 */
export const delayedScroll = (callback: () => void): (() => void) => {
  const timeoutId = setTimeout(callback, DELAY_DURATIONS.SCROLL);
  return () => clearTimeout(timeoutId);
};

/**
 * State reset delay utility
 * @param callback - Function to execute after state reset delay
 * @returns Cleanup function to cancel the timeout
 */
export const delayedStateReset = (callback: () => void): (() => void) => {
  const timeoutId = setTimeout(callback, DELAY_DURATIONS.STATE_RESET);
  return () => clearTimeout(timeoutId);
};

/**
 * Focus management delay utility
 * @param callback - Function to execute after focus delay
 * @returns Cleanup function to cancel the timeout
 */
export const delayedFocus = (callback: () => void): (() => void) => {
  const timeoutId = setTimeout(callback, DELAY_DURATIONS.FOCUS_MANAGEMENT);
  return () => clearTimeout(timeoutId);
};
