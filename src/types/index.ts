import { GitHubRepository } from '@/schemas/github';

export type LanguageFilter = string;

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface ThemeContextType {
  themePreference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setThemePreference: (theme: ThemePreference) => void;
}

export interface ApiError extends Error {
  status?: number;
  code?: string;
}

export interface UseRepositoriesReturn {
  data?: GitHubRepository[];
  isLoading: boolean;
  isFetching: boolean;
  error: ApiError | null;
  refetch: () => void;
  isStale: boolean;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
