// Storage Keys
export const STORAGE_KEYS = {
  STARRED_REPOSITORIES: 'gazer_starred_repositories',
  THEME_PREFERENCE: 'gazer_theme_preference',
} as const;

// Query Keys
export const QUERY_KEYS = {
  REPOSITORIES: 'repositories',
  TRENDING: 'trending',
} as const;

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_GITHUB_API_URL || 'https://api.github.com',
  ENDPOINTS: {
    SEARCH_REPOS: '/search/repositories',
    REPO_DETAILS: '/repos',
  },
  PARAMS: {
    SORT: 'stars',
    ORDER: 'desc',
    PER_PAGE: 30,
  },
  TIMEFRAMES: {
    DAILY: 'daily',
    WEEKLY: 'weekly',
    MONTHLY: 'monthly',
  },
  TIMEFRAME_DAYS: {
    DAILY: 1,
    WEEKLY: 7,
    MONTHLY: 30,
  },
  DEFAULT_TIMEFRAME: 'WEEKLY' as const,
} as const;

// API Error Types
export const API_ERROR_TYPES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  RATE_LIMIT: 'RATE_LIMIT',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

// Query Configuration
export const QUERY_CONFIG = {
  STALE_TIME: 5 * 60 * 1000, // 5 minutes
  CACHE_TIME: 10 * 60 * 1000, // 10 minutes
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY_BASE: 1000, // 1 second
  RETRY_DELAY_MAX: 30000, // 30 seconds
} as const;

// UI Configuration
export const UI = {
  ICON_SIZES: {
    SM: 16,
    MD: 20,
    LG: 24,
    XL: 28,
    XXL: 32,
    XXXL: 48,
    XXXXL: 64,
  },
  DIMENSIONS: {
    AVATAR_SIZE: 32,
    DESCRIPTION_TRUNCATE_LENGTH: 150,
    TOPIC_DISPLAY_LIMIT: 3,
  },
  LOADING: {
    SKELETON_COUNT: 6,
  },
  PAGINATION: {
    MAX_GITHUB_RESULTS: 1000, // GitHub API limit
    MAX_PAGES_LIMIT: 34, // 1000 / 30 per page
    STARRED_ITEMS_PER_PAGE: 12,
    SCROLL_DELAY: 300,
  },
  ANIMATION: {
    DURATION_FAST: 150,
    DURATION_NORMAL: 300,
    DURATION_SLOW: 500,
    SCROLL_DELAY: 100,
    SCROLL_BEHAVIOR: 'smooth' as const,
    SCROLL_BLOCK: 'start' as const,
  },
  TABS: {
    TRENDING: 'trending',
    STARRED: 'starred',
  },
} as const;

// Language Filter Options
export const LANGUAGES = {
  ALL: { value: '', display: 'All Languages' },
  JAVASCRIPT: { value: 'javascript', display: 'JavaScript' },
  TYPESCRIPT: { value: 'typescript', display: 'TypeScript' },
  PYTHON: { value: 'python', display: 'Python' },
  JAVA: { value: 'java', display: 'Java' },
  GO: { value: 'go', display: 'Go' },
  RUST: { value: 'rust', display: 'Rust' },
  CPP: { value: 'c++', display: 'C++' },
  CSHARP: { value: 'c#', display: 'C#' },
  PHP: { value: 'php', display: 'PHP' },
  RUBY: { value: 'ruby', display: 'Ruby' },
  SWIFT: { value: 'swift', display: 'Swift' },
  KOTLIN: { value: 'kotlin', display: 'Kotlin' },
  DART: { value: 'dart', display: 'Dart' },
  SCALA: { value: 'scala', display: 'Scala' },
} as const;

// Theme Configuration
export const THEME = {
  OPTIONS: {
    LIGHT: 'light' as const,
    DARK: 'dark' as const,
    SYSTEM: 'system' as const,
  },
  CSS_VARIABLES: {
    LIGHT: 'light' as const,
    DARK: 'dark' as const,
  },
  ATTRIBUTE_NAME: 'data-theme',
} as const;
