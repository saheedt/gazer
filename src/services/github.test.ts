import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { fetchTrendingRepositories, searchRepositories } from './github';
import { mockRepositories, mockGitHubSearchResponse } from '@/__mocks__/data';

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('GitHub Service Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('fetchTrendingRepositories', () => {
    it('should fetch trending repositories with correct URL parameters', async () => {
      const mockResponse = {
        ok: true,
        json: () => Promise.resolve(mockGitHubSearchResponse),
      };
      mockFetch.mockResolvedValue(mockResponse);

      const result = await fetchTrendingRepositories('javascript', 'WEEKLY', 1);

      expect(mockFetch).toHaveBeenCalledTimes(1);

      const calledUrl = mockFetch.mock.calls[0][0];
      const url = new URL(calledUrl);

      expect(url.pathname).toBe('/search/repositories');
      expect(url.searchParams.get('sort')).toBe('stars');
      expect(url.searchParams.get('order')).toBe('desc');
      expect(url.searchParams.get('per_page')).toBe('30');
      expect(url.searchParams.get('page')).toBe('1');
      expect(url.searchParams.get('q')).toContain('language:javascript');
      expect(url.searchParams.get('q')).toContain('created:>');

      expect(result).toEqual(mockRepositories);
    });

    it('should build correct query for different languages', async () => {
      const mockResponse = {
        ok: true,
        json: () => Promise.resolve(mockGitHubSearchResponse),
      };
      mockFetch.mockResolvedValue(mockResponse);

      await fetchTrendingRepositories('python', 'DAILY', 2);

      const calledUrl = mockFetch.mock.calls[0][0];
      const url = new URL(calledUrl);

      expect(url.searchParams.get('q')).toContain('language:python');
      expect(url.searchParams.get('page')).toBe('2');
    });

    it('should handle empty language filter', async () => {
      const mockResponse = {
        ok: true,
        json: () => Promise.resolve(mockGitHubSearchResponse),
      };
      mockFetch.mockResolvedValue(mockResponse);

      await fetchTrendingRepositories('', 'MONTHLY', 1);

      const calledUrl = mockFetch.mock.calls[0][0];
      const url = new URL(calledUrl);

      expect(url.searchParams.get('q')).not.toContain('language:');
      expect(url.searchParams.get('q')).toContain('created:>');
    });

    it('should handle API rate limit error', async () => {
      const mockResponse = {
        ok: false,
        status: 403,
        statusText: 'Forbidden',
      };
      mockFetch.mockResolvedValue(mockResponse);

      await expect(fetchTrendingRepositories()).rejects.toThrow(
        'API rate limit exceeded'
      );
    });

    it('should handle network errors', async () => {
      mockFetch.mockRejectedValue(new TypeError('Failed to fetch'));

      await expect(fetchTrendingRepositories()).rejects.toThrow(
        'Network error'
      );
    });

    it('should handle invalid response data', async () => {
      const mockResponse = {
        ok: true,
        json: () => Promise.resolve({ invalid: 'data' }),
      };
      mockFetch.mockResolvedValue(mockResponse);

      await expect(fetchTrendingRepositories()).rejects.toThrow();
    });

    it('should handle different timeframes correctly', async () => {
      const mockResponse = {
        ok: true,
        json: () => Promise.resolve(mockGitHubSearchResponse),
      };
      mockFetch.mockResolvedValue(mockResponse);

      await fetchTrendingRepositories('', 'DAILY', 1);
      let calledUrl = mockFetch.mock.calls[0][0];
      let url = new URL(calledUrl);
      let query = url.searchParams.get('q');

      expect(query).toMatch(/created:>\d{4}-\d{2}-\d{2}/);

      mockFetch.mockClear();

      await fetchTrendingRepositories('', 'WEEKLY', 1);
      calledUrl = mockFetch.mock.calls[0][0];
      url = new URL(calledUrl);
      query = url.searchParams.get('q');

      expect(query).toMatch(/created:>\d{4}-\d{2}-\d{2}/);
    });
  });

  describe('searchRepositories', () => {
    it('should search repositories with custom query', async () => {
      const mockResponse = {
        ok: true,
        json: () => Promise.resolve(mockGitHubSearchResponse),
      };
      mockFetch.mockResolvedValue(mockResponse);

      const result = await searchRepositories('react hooks', 2);

      expect(mockFetch).toHaveBeenCalledTimes(1);

      const calledUrl = mockFetch.mock.calls[0][0];
      const url = new URL(calledUrl);

      expect(url.searchParams.get('q')).toBe('react hooks');
      expect(url.searchParams.get('page')).toBe('2');
      expect(url.searchParams.get('sort')).toBe('stars');
      expect(url.searchParams.get('order')).toBe('desc');

      expect(result).toEqual(mockRepositories);
    });

    it('should handle search errors', async () => {
      const mockResponse = {
        ok: false,
        status: 422,
        statusText: 'Unprocessable Entity',
      };
      mockFetch.mockResolvedValue(mockResponse);

      await expect(searchRepositories('invalid query')).rejects.toThrow(
        'Invalid request parameters'
      );
    });
  });
});
