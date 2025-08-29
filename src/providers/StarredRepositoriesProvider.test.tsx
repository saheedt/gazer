import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import {
  StarredRepositoriesProvider,
  useStarredRepositories,
} from './StarredRepositoriesProvider';
import { mockRepositories, mockStarredRepositories } from '@/__mocks__/data';

const mockLocalStorage = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
  writable: true,
});

vi.mock('@/utils/storage', () => ({
  getStoredStarredRepositories: vi.fn(),
  addStarredRepository: vi.fn(),
  removeStarredRepository: vi.fn(),
  setupStorageSync: vi.fn(() => vi.fn()),
}));

import {
  getStoredStarredRepositories,
  addStarredRepository,
  removeStarredRepository,
  setupStorageSync,
} from '@/utils/storage';

const mockGetStoredStarredRepositories = vi.mocked(
  getStoredStarredRepositories
);
const mockAddStarredRepository = vi.mocked(addStarredRepository);
const mockRemoveStarredRepository = vi.mocked(removeStarredRepository);
const mockSetupStorageSync = vi.mocked(setupStorageSync);

function TestComponent() {
  const {
    starredRepos,
    starredCount,
    isLoading,
    starRepository,
    unstarRepository,
    isStarred,
    toggleStar,
    getGroupedRepos,
  } = useStarredRepositories();

  return (
    <div>
      <span data-testid="starred-count">{starredCount}</span>
      <span data-testid="is-loading">{isLoading.toString()}</span>
      <div data-testid="starred-repos">
        {starredRepos.map(repo => (
          <div key={repo.id} data-testid={`repo-${repo.id}`}>
            {repo.name}
          </div>
        ))}
      </div>
      <button onClick={() => starRepository(mockRepositories[0])}>
        Star Repository
      </button>
      <button onClick={() => unstarRepository(mockRepositories[0].id)}>
        Unstar Repository
      </button>
      <button onClick={() => toggleStar(mockRepositories[0])}>
        Toggle Star
      </button>
      <span data-testid="is-starred">
        {isStarred(mockRepositories[0].id).toString()}
      </span>
      <div data-testid="grouped-repos">
        {getGroupedRepos().map(group => (
          <div key={group.label} data-testid={`group-${group.label}`}>
            {group.label}: {group.count}
          </div>
        ))}
      </div>
    </div>
  );
}

describe('StarredRepositoriesProvider Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetStoredStarredRepositories.mockReturnValue([]);
    mockAddStarredRepository.mockReturnValue(true);
    mockRemoveStarredRepository.mockReturnValue(true);
    mockSetupStorageSync.mockReturnValue(vi.fn());
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with empty starred repositories', async () => {
    mockGetStoredStarredRepositories.mockReturnValue([]);

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('is-loading')).toHaveTextContent('false');
    });

    expect(screen.getByTestId('starred-count')).toHaveTextContent('0');
    expect(screen.getByTestId('is-starred')).toHaveTextContent('false');
  });

  it('should initialize with existing starred repositories', async () => {
    mockGetStoredStarredRepositories.mockReturnValue(mockStarredRepositories);

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('is-loading')).toHaveTextContent('false');
    });

    expect(screen.getByTestId('starred-count')).toHaveTextContent('3');
    expect(
      screen.getByTestId(`repo-${mockStarredRepositories[0].id}`)
    ).toBeInTheDocument();
  });

  it('should star a repository', async () => {
    mockGetStoredStarredRepositories.mockReturnValue([]);

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('is-loading')).toHaveTextContent('false');
    });

    fireEvent.click(screen.getByText('Star Repository'));

    await waitFor(() => {
      expect(screen.getByTestId('starred-count')).toHaveTextContent('1');
      expect(screen.getByTestId('is-starred')).toHaveTextContent('true');
    });

    expect(mockAddStarredRepository).toHaveBeenCalledWith(
      expect.objectContaining({
        ...mockRepositories[0],
        starred_at: expect.any(String),
      })
    );
  });

  it('should unstar a repository', async () => {
    mockGetStoredStarredRepositories.mockReturnValue(mockStarredRepositories);

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('starred-count')).toHaveTextContent('3');
    });

    fireEvent.click(screen.getByText('Unstar Repository'));

    await waitFor(() => {
      expect(screen.getByTestId('starred-count')).toHaveTextContent('2');
    });

    expect(mockRemoveStarredRepository).toHaveBeenCalledWith(
      mockRepositories[0].id
    );
  });

  it('should toggle star status', async () => {
    mockGetStoredStarredRepositories.mockReturnValue([]);

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('is-loading')).toHaveTextContent('false');
    });

    expect(screen.getByTestId('is-starred')).toHaveTextContent('false');

    fireEvent.click(screen.getByText('Toggle Star'));

    await waitFor(() => {
      expect(screen.getByTestId('is-starred')).toHaveTextContent('true');
      expect(screen.getByTestId('starred-count')).toHaveTextContent('1');
    });

    fireEvent.click(screen.getByText('Toggle Star'));

    await waitFor(() => {
      expect(screen.getByTestId('is-starred')).toHaveTextContent('false');
      expect(screen.getByTestId('starred-count')).toHaveTextContent('0');
    });
  });

  it('should not duplicate starred repositories', async () => {
    mockGetStoredStarredRepositories.mockReturnValue([
      mockStarredRepositories[0],
    ]);

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('starred-count')).toHaveTextContent('1');
    });

    fireEvent.click(screen.getByText('Star Repository'));

    expect(screen.getByTestId('starred-count')).toHaveTextContent('1');
  });

  it('should group repositories by date', async () => {
    mockGetStoredStarredRepositories.mockReturnValue(mockStarredRepositories);

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('is-loading')).toHaveTextContent('false');
    });

    const groupedContainer = screen.getByTestId('grouped-repos');
    expect(groupedContainer).toBeInTheDocument();
    expect(groupedContainer.children.length).toBeGreaterThan(0);
  });

  it('should handle storage errors gracefully', async () => {
    mockGetStoredStarredRepositories.mockImplementation(() => {
      throw new Error('Storage error');
    });

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('is-loading')).toHaveTextContent('false');
    });

    expect(screen.getByTestId('starred-count')).toHaveTextContent('0');

    consoleSpy.mockRestore();
  });

  it('should set up storage synchronization', () => {
    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    expect(mockSetupStorageSync).toHaveBeenCalledWith(expect.any(Function));
  });

  it('should throw error when used outside provider', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<TestComponent />);
    }).toThrow(
      'useStarredRepositories must be used within a StarredRepositoriesProvider'
    );

    consoleSpy.mockRestore();
  });

  it('should sort repositories by date descending', async () => {
    const unsortedRepos = [
      { ...mockStarredRepositories[2], starred_at: '2023-12-15T11:45:00Z' }, // Oldest
      { ...mockStarredRepositories[0], starred_at: '2024-01-20T09:15:00Z' }, // Newest
      { ...mockStarredRepositories[1], starred_at: '2024-01-18T14:30:00Z' }, // Middle
    ];

    mockGetStoredStarredRepositories.mockReturnValue(unsortedRepos);

    render(
      <StarredRepositoriesProvider>
        <TestComponent />
      </StarredRepositoriesProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('is-loading')).toHaveTextContent('false');
    });

    const repoElements = screen.getByTestId('starred-repos').children;

    expect(repoElements[0]).toHaveAttribute(
      'data-testid',
      `repo-${mockStarredRepositories[0].id}`
    );
    expect(repoElements[1]).toHaveAttribute(
      'data-testid',
      `repo-${mockStarredRepositories[1].id}`
    );
    expect(repoElements[2]).toHaveAttribute(
      'data-testid',
      `repo-${mockStarredRepositories[2].id}`
    );
  });
});
