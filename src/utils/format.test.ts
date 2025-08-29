import { describe, it, expect } from 'vitest';
import { formatNumber, truncateText, formatLanguageName } from './format';

describe('Format Utilities', () => {
  describe('formatNumber', () => {
    it('should format numbers less than 1000 with commas', () => {
      expect(formatNumber(123)).toBe('123');
      expect(formatNumber(999)).toBe('999');
    });

    it('should format thousands with K suffix', () => {
      expect(formatNumber(1000)).toBe('1.0K');
      expect(formatNumber(1500)).toBe('1.5K');
    });

    it('should format millions with M suffix', () => {
      expect(formatNumber(999999)).toBe('1.0M');
      expect(formatNumber(1000000)).toBe('1.0M');
      expect(formatNumber(1500000)).toBe('1.5M');
    });

    it('should format billions with B suffix', () => {
      expect(formatNumber(999999999)).toBe('1.0B');
      expect(formatNumber(1000000000)).toBe('1.0B');
      expect(formatNumber(1500000000)).toBe('1.5B');
    });
  });

  describe('truncateText', () => {
    it('should return original text if shorter than max length', () => {
      const text = 'Short text';
      expect(truncateText(text, 50)).toBe(text);
    });

    it('should truncate text longer than max length', () => {
      const text = 'This is a very long text that should be truncated';
      const result = truncateText(text, 20);
      expect(result).toBe('This is a very long...');
      expect(result.length).toBe(22); // 20 + '...' 22 instead of 23 <- edge case of empty char trimming
    });

    it('should use default max length of 100', () => {
      const text = 'a'.repeat(150);
      const result = truncateText(text);
      expect(result.length).toBe(103); // 100 + '...'
    });

    it('should trim whitespace before adding ellipsis', () => {
      const text = 'This is a text with spaces at the end    ';
      const result = truncateText(text, 20);
      expect(result).toBe('This is a text with...');
    });
  });

  describe('formatLanguageName', () => {
    it('should capitalize first letter of language name', () => {
      expect(formatLanguageName('javascript')).toBe('Javascript');
      expect(formatLanguageName('python')).toBe('Python');
      expect(formatLanguageName('go')).toBe('Go');
    });

    it('should return "Unknown" for null language', () => {
      expect(formatLanguageName(null)).toBe('Unknown');
    });

    it('should handle empty string', () => {
      expect(formatLanguageName('')).toBe('Unknown');
    });

    it('should handle already capitalized language names', () => {
      expect(formatLanguageName('TypeScript')).toBe('TypeScript');
    });
  });
});
