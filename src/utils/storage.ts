import { STORAGE_KEYS } from '@/constants';
import { StarredRepository } from '@/schemas/github';

/**
 * Safe localStorage wrapper with error handling
 */
const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      if (typeof window === 'undefined') return null;
      return localStorage.getItem(key);
    } catch (error) {
      console.warn(`Failed to get item from localStorage: ${key}`, error);
      return null;
    }
  },

  setItem: (key: string, value: string): boolean => {
    try {
      if (typeof window === 'undefined') return false;
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn(`Failed to set item in localStorage: ${key}`, error);
      return false;
    }
  },

  removeItem: (key: string): boolean => {
    try {
      if (typeof window === 'undefined') return false;
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn(`Failed to remove item from localStorage: ${key}`, error);
      return false;
    }
  },

  clear: (): boolean => {
    try {
      if (typeof window === 'undefined') return false;
      localStorage.clear();
      return true;
    } catch (error) {
      console.warn('Failed to clear localStorage', error);
      return false;
    }
  },
};

/**
 * Get starred repositories from localStorage
 */
export const getStoredStarredRepositories = (): StarredRepository[] => {
  const stored = safeLocalStorage.getItem(STORAGE_KEYS.STARRED_REPOSITORIES);
  if (!stored) return [];

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('Failed to parse starred repositories from storage', error);
    return [];
  }
};

/**
 * Save starred repositories to localStorage
 */
export const setStoredStarredRepositories = (
  repositories: StarredRepository[]
): boolean => {
  try {
    const serialized = JSON.stringify(repositories);
    return safeLocalStorage.setItem(
      STORAGE_KEYS.STARRED_REPOSITORIES,
      serialized
    );
  } catch (error) {
    console.warn('Failed to save starred repositories to storage', error);
    return false;
  }
};

/**
 * Add a repository to starred list
 */
export const addStarredRepository = (
  repository: StarredRepository
): boolean => {
  const current = getStoredStarredRepositories();
  const exists = current.some(repo => repo.id === repository.id);

  if (exists) return true; // Already starred

  const updated = [repository, ...current];
  return setStoredStarredRepositories(updated);
};

/**
 * Remove a repository from starred list
 */
export const removeStarredRepository = (repositoryId: number): boolean => {
  const current = getStoredStarredRepositories();
  const filtered = current.filter(repo => repo.id !== repositoryId);
  return setStoredStarredRepositories(filtered);
};

/**
 * Clear all application data from localStorage
 */
export const clearAllStorage = (): boolean => {
  try {
    const keys = Object.values(STORAGE_KEYS);
    let success = true;

    keys.forEach(key => {
      if (!safeLocalStorage.removeItem(key)) {
        success = false;
      }
    });

    return success;
  } catch (error) {
    console.warn('Failed to clear all storage', error);
    return false;
  }
};

/**
 * Sync data across browser tabs using storage events
 */
export const setupStorageSync = (callback: () => void) => {
  if (typeof window === 'undefined') return () => {};

  const handleStorageChange = (event: StorageEvent) => {
    const appKeys = Object.values(STORAGE_KEYS);
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    if (event.key && appKeys.includes(event.key as any)) {
      callback();
    }
  };

  window.addEventListener('storage', handleStorageChange);

  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
};
