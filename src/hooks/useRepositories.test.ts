import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useRepositories } from './useRepositories';
import { mockRepositories } from '@/__mocks__/data';
import { API_ERROR_TYPES } from '@/constants';

vi.mock('@/services/github', () => ({
  fetchTrendingRepositories: vi.fn(),
}));

import { fetchTrendingRepositories } from '@/services/github';

const mockFetchTrendingRepositories = vi.mocked(fetchTrendingRepositories);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      gcTime: 0,
      staleTime: 0,
    },
  },
});

const createWrapper = () => {
  return ({ children }: { children: React.ReactNode }) => {
    return React.createElement(
      QueryClientProvider,
      { client: queryClient },
      children
    );
  };
};

describe('useRepositories Hook Integration Tests', () => {
  beforeAll(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
  afterAll(() => vi.useRealTimers());
  beforeEach(() => {
    vi.clearAllMocks();
  });
  afterEach(() => {
    queryClient.clear();
  });

  it('should fetch repositories successfully', async () => {
    mockFetchTrendingRepositories.mockResolvedValue(mockRepositories);

    const { result } = renderHook(() => useRepositories('javascript', 1), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.data).toBeUndefined();
    expect(result.current.error).toBeNull();

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toEqual(mockRepositories);
    expect(result.current.error).toBeNull();
    expect(mockFetchTrendingRepositories).toHaveBeenCalledWith(
      'javascript',
      'WEEKLY',
      1
    );
  });

  it('should handle different language filters', async () => {
    mockFetchTrendingRepositories.mockResolvedValue(mockRepositories);

    const { result } = renderHook(() => useRepositories('python', 2), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(mockFetchTrendingRepositories).toHaveBeenCalledWith(
      'python',
      'WEEKLY',
      2
    );
  });

  it('should handle empty language filter', async () => {
    mockFetchTrendingRepositories.mockResolvedValue(mockRepositories);

    const { result } = renderHook(() => useRepositories('', 1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(mockFetchTrendingRepositories).toHaveBeenCalledWith('', 'WEEKLY', 1);
  });

  it('should handle API errors', async () => {
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    const apiError = new Error('API rate limit exceeded') as any;
    apiError.status = 403;
    apiError.code = API_ERROR_TYPES.RATE_LIMIT;

    mockFetchTrendingRepositories.mockRejectedValue(apiError);

    const { result } = renderHook(() => useRepositories('javascript', 1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toBeUndefined();
    expect(result.current.error).toEqual(apiError);
  });

  it('should handle network errors', async () => {
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    const networkError = new Error('Network error') as any;
    networkError.code = API_ERROR_TYPES.NETWORK_ERROR;
    networkError.status = 400;

    mockFetchTrendingRepositories.mockRejectedValue(networkError);

    const { result } = renderHook(() => useRepositories('javascript', 1), {
      wrapper: createWrapper(),
    });

    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
        expect(result.current.isFetching).toBe(false);
      },
      { timeout: 5000 }
    );

    expect(result.current.error).toEqual(networkError);
  });

  it('should provide refetch functionality', async () => {
    mockFetchTrendingRepositories.mockResolvedValue(mockRepositories);

    const { result } = renderHook(() => useRepositories('javascript', 1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(mockFetchTrendingRepositories).toHaveBeenCalledTimes(1);

    result.current.refetch();

    await waitFor(() => {
      expect(mockFetchTrendingRepositories).toHaveBeenCalledTimes(2);
    });
  });

  it('should handle isFetching state correctly', async () => {
    mockFetchTrendingRepositories.mockImplementation(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
      return mockRepositories;
    });

    const { result } = renderHook(() => useRepositories('javascript', 1), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isFetching).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.isFetching).toBe(false);
    });

    queryClient.removeQueries();
    result.current.refetch();

    await waitFor(() => {
      expect(result.current.isFetching).toBe(true);
    });

    await waitFor(() => {
      expect(result.current.isFetching).toBe(false);
    });
  });

  it('should use default parameters when not provided', async () => {
    mockFetchTrendingRepositories.mockResolvedValue(mockRepositories);

    const { result } = renderHook(() => useRepositories(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(mockFetchTrendingRepositories).toHaveBeenCalledWith('', 'WEEKLY', 1);
  });
});
