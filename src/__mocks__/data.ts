import {
  GitHubRepository,
  StarredRepository,
  GitHubOwner,
  GitHubLicense,
} from '@/schemas/github';

export const mockGitHubOwner: GitHubOwner = {
  id: 12345,
  login: 'octocat',
  avatar_url: 'https://avatars.githubusercontent.com/u/12345?v=4',
  html_url: 'https://github.com/octocat',
  type: 'User',
};

export const mockGitHubLicense: GitHubLicense = {
  name: 'MIT License',
  spdx_id: 'MIT',
  url: 'https://api.github.com/licenses/mit',
};

export const mockGitHubRepository: GitHubRepository = {
  id: 123456789,
  name: 'awesome-project',
  full_name: 'octocat/awesome-project',
  description:
    'An awesome project that demonstrates best practices in modern web development',
  html_url: 'https://github.com/octocat/awesome-project',
  stargazers_count: 1250,
  language: 'TypeScript',
  created_at: '2023-01-15T10:30:00Z',
  updated_at: '2024-01-15T14:45:30Z',
  owner: mockGitHubOwner,
  topics: ['react', 'typescript', 'nextjs', 'testing'],
  license: mockGitHubLicense,
  forks_count: 89,
  watchers_count: 1250,
  open_issues_count: 12,
  default_branch: 'main',
  archived: false,
  disabled: false,
  private: false,
};

export const mockStarredRepository: StarredRepository = {
  ...mockGitHubRepository,
  starred_at: '2024-01-20T09:15:00Z',
};

export const mockRepositories: GitHubRepository[] = [
  mockGitHubRepository,
  {
    ...mockGitHubRepository,
    id: 987654321,
    name: 'another-project',
    full_name: 'octocat/another-project',
    description: 'Another great project for testing purposes',
    stargazers_count: 500,
    language: 'JavaScript',
    created_at: '2023-06-10T08:20:00Z',
    updated_at: '2024-01-10T16:30:00Z',
    topics: ['javascript', 'nodejs', 'express'],
  },
  {
    ...mockGitHubRepository,
    id: 555666777,
    name: 'python-utils',
    full_name: 'octocat/python-utils',
    description: null,
    stargazers_count: 75,
    language: 'Python',
    created_at: '2023-12-01T12:00:00Z',
    updated_at: '2024-01-05T10:15:00Z',
    topics: [],
    license: null,
  },
];

export const mockStarredRepositories: StarredRepository[] = [
  {
    ...mockRepositories[0],
    starred_at: '2024-01-20T09:15:00Z',
  },
  {
    ...mockRepositories[1],
    starred_at: '2024-01-18T14:30:00Z',
  },
  {
    ...mockRepositories[2],
    starred_at: '2023-12-15T11:45:00Z',
  },
];

export const mockGitHubSearchResponse = {
  total_count: 3,
  incomplete_results: false,
  items: mockRepositories,
};

export const mockApiErrors = {
  networkError: new Error(
    'Network error. Please check your internet connection.'
  ),
  rateLimitError: {
    status: 403,
    statusText: 'Forbidden',
    message: 'API rate limit exceeded. Please try again later.',
  },
  notFoundError: {
    status: 404,
    statusText: 'Not Found',
    message: 'Resource not found',
  },
  serverError: {
    status: 500,
    statusText: 'Internal Server Error',
    message: 'Service is temporarily unavailable',
  },
};

export const mockDates = {
  now: '2024-01-20T12:00:00Z',
  today: '2024-01-20T09:15:00Z',
  yesterday: '2024-01-19T11:30:00Z',
  thisWeek: '2024-01-18T14:30:00Z',
  lastWeek: '2024-01-12T10:45:00Z',
  thisMonth: '2024-01-05T11:20:00Z',
  lastMonth: '2023-12-15T16:10:00Z',
  invalidDate: 'not-a-date',
  futureDate: '2090-06-15T08:30:00Z',
};

export const mockLocalStorageData = {
  starredRepositories: JSON.stringify(mockStarredRepositories),
  themePreference: 'dark',
  emptyArray: JSON.stringify([]),
  invalidJson: 'invalid-json-string',
};

export const mockThemeValues = {
  light: 'light',
  dark: 'dark',
  system: 'system',
  invalid: 'invalid-theme',
};

export const mockLanguageFilters = {
  all: '',
  javascript: 'javascript',
  typescript: 'typescript',
  python: 'python',
  invalid: 'invalid-language',
};

export const mockPaginationData = {
  currentPage: 1,
  totalItems: 100,
  itemsPerPage: 10,
  totalPages: 10,
  maxPages: 34,
};

export const mockClassNames = {
  base: 'base-class',
  conditional: 'conditional-class',
  additional: 'additional-class',
  empty: '',
  undefined: undefined,
  null: null,
  false: false,
};
