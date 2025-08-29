'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';
import {
  getStoredStarredRepositories,
  addStarredRepository as addToStorage,
  removeStarredRepository as removeFromStorage,
  setupStorageSync,
} from '@/utils/storage';
import { getDateGroupKey, formatGroupKey, sortByDateDesc } from '@/utils/date';
import { GitHubRepository, StarredRepository } from '@/schemas/github';

interface StarredRepositoriesContextType {
  starredRepos: StarredRepository[];
  starredCount: number;
  isLoading: boolean;
  starRepository: (repository: GitHubRepository) => void;
  unstarRepository: (repositoryId: number) => void;
  isStarred: (repositoryId: number) => boolean;
  toggleStar: (repository: GitHubRepository) => void;
  getGroupedRepos: () => Array<{
    label: string;
    repositories: StarredRepository[];
    count: number;
  }>;
}

const StarredRepositoriesContext = createContext<
  StarredRepositoriesContextType | undefined
>(undefined);

interface StarredRepositoriesProviderProps {
  children: ReactNode;
}

export function StarredRepositoriesProvider({
  children,
}: StarredRepositoriesProviderProps) {
  const [starredRepos, setStarredRepos] = useState<StarredRepository[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStarredRepos = () => {
      try {
        const stored = getStoredStarredRepositories();
        setStarredRepos(stored);
      } catch (error) {
        console.error('Failed to load starred repositories:', error);
        setStarredRepos([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadStarredRepos();

    // Set up cross-tab synchronization
    const cleanup = setupStorageSync(() => {
      loadStarredRepos();
    });

    return cleanup;
  }, []);

  const starRepository = useCallback((repository: GitHubRepository) => {
    const starredRepo: StarredRepository = {
      ...repository,
      starred_at: new Date().toISOString(),
    };

    setStarredRepos(prev => {
      if (prev.some(repo => repo.id === repository.id)) {
        return prev;
      }

      const updated = [starredRepo, ...prev];
      addToStorage(starredRepo);
      return updated;
    });
  }, []);

  const unstarRepository = useCallback((repositoryId: number) => {
    setStarredRepos(prev => {
      const filtered = prev.filter(repo => repo.id !== repositoryId);
      removeFromStorage(repositoryId);
      return filtered;
    });
  }, []);

  const isStarred = useCallback(
    (repositoryId: number): boolean => {
      return starredRepos.some(repo => repo.id === repositoryId);
    },
    [starredRepos]
  );

  const toggleStar = useCallback(
    (repository: GitHubRepository) => {
      if (isStarred(repository.id)) {
        unstarRepository(repository.id);
      } else {
        starRepository(repository);
      }
    },
    [isStarred, starRepository, unstarRepository]
  );

  const getGroupedRepos = useCallback(() => {
    const sorted = [...starredRepos].sort(sortByDateDesc);
    const grouped = new Map<string, StarredRepository[]>();

    sorted.forEach(repo => {
      const groupKey = getDateGroupKey(repo.starred_at);
      if (!grouped.has(groupKey)) {
        grouped.set(groupKey, []);
      }
      grouped.get(groupKey)!.push(repo);
    });

    return Array.from(grouped.entries()).map(([key, repos]) => ({
      label: formatGroupKey(key),
      repositories: repos,
      count: repos.length,
    }));
  }, [starredRepos]);

  const starredCount = useMemo(() => starredRepos.length, [starredRepos]);

  const sortedRepos = useMemo(() => {
    return [...starredRepos].sort(sortByDateDesc);
  }, [starredRepos]);

  const contextValue: StarredRepositoriesContextType = {
    starredRepos: sortedRepos,
    starredCount,
    isLoading,
    starRepository,
    unstarRepository,
    isStarred,
    toggleStar,
    getGroupedRepos,
  };

  return (
    <StarredRepositoriesContext.Provider value={contextValue}>
      {children}
    </StarredRepositoriesContext.Provider>
  );
}

export function useStarredRepositories() {
  const context = useContext(StarredRepositoriesContext);
  if (context === undefined) {
    throw new Error(
      'useStarredRepositories must be used within a StarredRepositoriesProvider'
    );
  }
  return context;
}

export function useStarredCount(): number {
  const context = useContext(StarredRepositoriesContext);
  if (context === undefined) {
    throw new Error(
      'useStarredCount must be used within a StarredRepositoriesProvider'
    );
  }
  return context.starredCount;
}

export function useIsRepositoryStarred(repositoryId: number): boolean {
  const context = useContext(StarredRepositoriesContext);
  if (context === undefined) {
    throw new Error(
      'useIsRepositoryStarred must be used within a StarredRepositoriesProvider'
    );
  }
  return context.isStarred(repositoryId);
}
