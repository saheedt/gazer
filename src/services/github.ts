import {
  GitHubSearchResponseSchema,
  type GitHubRepository,
} from '@/schemas/github';
import { API_CONFIG } from '@/constants';
import type { LanguageFilter } from '@/types';
import { transformApiError, handleCommonErrors } from '@/utils/errorHandling';

/**
 * Build the search query for trending repositories
 */
const buildTrendingQuery = (
  language: LanguageFilter,
  timeframe: keyof typeof API_CONFIG.TIMEFRAMES
): string => {
  const days = API_CONFIG.TIMEFRAME_DAYS[timeframe];
  const date = new Date();
  date.setDate(date.getDate() - days);
  const dateString = date.toISOString().split('T')[0];

  return [
    `created:>${dateString}`,
    language && language !== '' && `language:${language}`,
  ]
    .filter(Boolean)
    .join(' ');
};

/**
 * Fetch trending repositories from GitHub API
 */
export const fetchTrendingRepositories = async (
  language: LanguageFilter = '',
  timeframe: keyof typeof API_CONFIG.TIMEFRAMES = 'WEEKLY',
  page: number = 1
): Promise<GitHubRepository[]> => {
  try {
    const query = buildTrendingQuery(language, timeframe);
    const url = new URL(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SEARCH_REPOS}`
    );

    url.searchParams.append('q', query);
    url.searchParams.append('sort', API_CONFIG.PARAMS.SORT);
    url.searchParams.append('order', API_CONFIG.PARAMS.ORDER);
    url.searchParams.append('per_page', API_CONFIG.PARAMS.PER_PAGE.toString());
    url.searchParams.append('page', page.toString());

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw transformApiError(response);
    }

    const data = await response.json();

    const validatedData = GitHubSearchResponseSchema.parse(data);

    return validatedData.items;
  } catch (error) {
    throw handleCommonErrors(error);
  }
};

/**
 * Search repositories with custom query
 */
export const searchRepositories = async (
  query: string,
  page: number = 1
): Promise<GitHubRepository[]> => {
  try {
    const url = new URL(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SEARCH_REPOS}`
    );

    url.searchParams.append('q', query);
    url.searchParams.append('sort', API_CONFIG.PARAMS.SORT);
    url.searchParams.append('order', API_CONFIG.PARAMS.ORDER);
    url.searchParams.append('per_page', API_CONFIG.PARAMS.PER_PAGE.toString());
    url.searchParams.append('page', page.toString());

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw transformApiError(response);
    }

    const data = await response.json();
    const validatedData = GitHubSearchResponseSchema.parse(data);

    return validatedData.items;
  } catch (error) {
    throw handleCommonErrors(error);
  }
};
