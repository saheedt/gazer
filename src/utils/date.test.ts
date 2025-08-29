import { describe, it, expect, beforeEach, vi } from 'vitest';
import { format } from 'date-fns';
import {
  formatRelativeTime,
  getDateGroupKey,
  formatGroupKey,
  sortByDateDesc,
} from './date';
import { mockDates, mockStarredRepositories } from '@/__mocks__/data';

const mockNow = new Date(mockDates.now);

describe('Date Utilities', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(mockNow);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('formatRelativeTime', () => {
    it('should format valid date strings to relative time', () => {
      const result = formatRelativeTime(mockDates.yesterday);
      expect(result).toMatch(/ago$/);
      expect(result).toContain('1 day');
    });

    it('should handle recent dates', () => {
      const twoHoursAgo = new Date(
        mockNow.getTime() - 2 * 60 * 60 * 1000
      ).toISOString();
      const result = formatRelativeTime(twoHoursAgo);
      expect(result).toContain('2 hours');
      expect(result).toMatch(/ago$/);
    });

    it('should return "Invalid date" for invalid date strings', () => {
      expect(formatRelativeTime(mockDates.invalidDate)).toBe('Invalid date');
      expect(formatRelativeTime('')).toBe('Invalid date');
    });

    it('should handle edge cases gracefully', () => {
      expect(formatRelativeTime('2024-13-45T25:70:90Z')).toBe('Invalid date');
    });
  });

  describe('getDateGroupKey', () => {
    it('should return "today" for dates from today', () => {
      expect(getDateGroupKey(mockDates.today)).toBe('today');
    });

    it('should return "this-week" for dates within the last 7 days', () => {
      expect(getDateGroupKey(mockDates.thisWeek)).toBe('this-week');
    });

    it('should return "this-month" for dates within the last 30 days', () => {
      expect(getDateGroupKey(mockDates.thisMonth)).toBe('this-month');
    });

    it('should return YYYY-MM format for older dates', () => {
      expect(getDateGroupKey(mockDates.lastMonth)).toBe('2023-12');
    });

    it('should return "invalid" for invalid dates', () => {
      expect(getDateGroupKey(mockDates.invalidDate)).toBe('invalid');
      expect(getDateGroupKey('')).toBe('invalid');
    });
  });

  describe('formatGroupKey', () => {
    it('should format special group keys correctly', () => {
      expect(formatGroupKey('today')).toBe('Today');
      expect(formatGroupKey('this-week')).toBe('This Week');
      expect(formatGroupKey('this-month')).toBe('This Month');
      expect(formatGroupKey('invalid')).toBe('Invalid Date');
    });

    it('should format YYYY-MM keys to readable month/year', () => {
      expect(formatGroupKey('2023-12')).toBe('December 2023');
      expect(formatGroupKey('2024-01')).toBe('January 2024');
      expect(formatGroupKey('2024-06')).toBe('June 2024');
    });

    it('should return the original key for unrecognized formats', () => {
      expect(formatGroupKey('unknown-format')).toBe('unknown-format');
      expect(formatGroupKey('2024')).toBe('2024');
    });

    it('should handle invalid YYYY-MM formats gracefully', () => {
      const date = new Date(parseInt('2024'), parseInt('13') - 1);
      expect(formatGroupKey('2024-13')).toBe(format(date, 'MMMM yyyy'));
      expect(formatGroupKey('invalid-mm')).toBe('invalid-mm');
    });
  });

  describe('sortByDateDesc', () => {
    it('should sort repositories by date in descending order (newest first)', () => {
      const repos = [...mockStarredRepositories];
      const sorted = repos.sort(sortByDateDesc);

      expect(sorted[0].starred_at).toBe('2024-01-20T09:15:00Z');
      expect(sorted[1].starred_at).toBe('2024-01-18T14:30:00Z');
      expect(sorted[2].starred_at).toBe('2023-12-15T11:45:00Z');
    });

    it('should handle repositories with different date fields', () => {
      const repos = [
        { updated_at: '2024-01-15T10:00:00Z' },
        { created_at: '2024-01-20T10:00:00Z' },
        { starred_at: '2024-01-21T10:00:00Z' },
      ];

      const sorted = repos.sort(sortByDateDesc);

      expect(sorted[0]).toHaveProperty('starred_at');
      expect(sorted[1]).toHaveProperty('created_at');
      expect(sorted[2]).toHaveProperty('updated_at');
    });

    it('should handle repositories with missing dates', () => {
      const repos = [
        { id: 1 },
        { updated_at: '2024-01-15T10:00:00Z', id: 2 },
        { id: 3 },
      ];

      expect(() => repos.sort(sortByDateDesc)).not.toThrow();
    });

    it('should handle invalid dates gracefully', () => {
      const repos = [
        { updated_at: mockDates.invalidDate },
        { updated_at: '2024-01-15T10:00:00Z' },
      ];

      expect(() => repos.sort(sortByDateDesc)).not.toThrow();
    });
  });
});
