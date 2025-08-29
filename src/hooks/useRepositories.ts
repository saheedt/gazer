import { useQuery } from '@tanstack/react-query';
import { fetchTrendingRepositories } from '@/services/github';
import { QUERY_CONFIG, QUERY_KEYS, API_CONFIG } from '@/constants';
import { shouldRetryError } from '@/utils/errorHandling';
import type { LanguageFilter, UseRepositoriesReturn, ApiError } from '@/types';

export const useRepositories = (
  language: LanguageFilter = '',
  page: number = 1
): UseRepositoriesReturn => {
  const { data, isLoading, isFetching, error, refetch, isStale } = useQuery({
    queryKey: [QUERY_KEYS.REPOSITORIES, QUERY_KEYS.TRENDING, language, page],
    queryFn: () =>
      fetchTrendingRepositories(language, API_CONFIG.DEFAULT_TIMEFRAME, page),
    staleTime: QUERY_CONFIG.STALE_TIME,
    gcTime: QUERY_CONFIG.CACHE_TIME,
    retry: (failureCount, error) =>
      shouldRetryError(error) && failureCount < QUERY_CONFIG.RETRY_ATTEMPTS,
    retryDelay: attemptIndex =>
      Math.min(
        QUERY_CONFIG.RETRY_DELAY_BASE * 2 ** attemptIndex,
        QUERY_CONFIG.RETRY_DELAY_MAX
      ),
  });

  return {
    data,
    isLoading,
    isFetching,
    error: error as ApiError | null,
    refetch,
    isStale,
  };
};
