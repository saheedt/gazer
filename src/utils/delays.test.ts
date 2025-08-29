import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  delayedScroll,
  delayedStateReset,
  delayedFocus,
  DELAY_DURATIONS,
} from './delays';

describe('Delay Utilities', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('DELAY_DURATIONS constants', () => {
    it('should have all required duration constants', () => {
      expect(DELAY_DURATIONS.SCROLL).toBe(100);
      expect(DELAY_DURATIONS.STATE_RESET).toBe(150);
      expect(DELAY_DURATIONS.FOCUS_MANAGEMENT).toBe(150);
      expect(DELAY_DURATIONS.DEBOUNCE_DEFAULT).toBe(300);
      expect(DELAY_DURATIONS.THROTTLE_DEFAULT).toBe(100);
    });
  });

  describe('delayedScroll', () => {
    it('should execute callback after scroll delay', () => {
      const callback = vi.fn();

      delayedScroll(callback);

      expect(callback).not.toHaveBeenCalled();

      vi.advanceTimersByTime(DELAY_DURATIONS.SCROLL);

      expect(callback).toHaveBeenCalledTimes(1);
    });

    it('should return cleanup function that cancels the timeout', () => {
      const callback = vi.fn();

      const cleanup = delayedScroll(callback);
      cleanup();

      vi.advanceTimersByTime(DELAY_DURATIONS.SCROLL);

      expect(callback).not.toHaveBeenCalled();
    });
  });

  describe('delayedStateReset', () => {
    it('should execute callback after state reset delay', () => {
      const callback = vi.fn();

      delayedStateReset(callback);

      expect(callback).not.toHaveBeenCalled();

      vi.advanceTimersByTime(DELAY_DURATIONS.STATE_RESET);

      expect(callback).toHaveBeenCalledTimes(1);
    });

    it('should return cleanup function that cancels the timeout', () => {
      const callback = vi.fn();

      const cleanup = delayedStateReset(callback);
      cleanup();

      vi.advanceTimersByTime(DELAY_DURATIONS.STATE_RESET);

      expect(callback).not.toHaveBeenCalled();
    });
  });

  describe('delayedFocus', () => {
    it('should execute callback after focus delay', () => {
      const callback = vi.fn();

      delayedFocus(callback);

      expect(callback).not.toHaveBeenCalled();

      vi.advanceTimersByTime(DELAY_DURATIONS.FOCUS_MANAGEMENT);

      expect(callback).toHaveBeenCalledTimes(1);
    });

    it('should return cleanup function that cancels the timeout', () => {
      const callback = vi.fn();

      const cleanup = delayedFocus(callback);
      cleanup();

      vi.advanceTimersByTime(DELAY_DURATIONS.FOCUS_MANAGEMENT);

      expect(callback).not.toHaveBeenCalled();
    });
  });
});
