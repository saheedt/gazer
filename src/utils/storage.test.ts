import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  getStoredStarredRepositories,
  setStoredStarredRepositories,
  addStarredRepository,
  removeStarredRepository,
  clearAllStorage,
  setupStorageSync,
} from './storage';
import { STORAGE_KEYS } from '@/constants';
import {
  mockStarredRepositories,
  mockLocalStorageData,
} from '@/__mocks__/data';

const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

describe('Storage Utilities', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true,
    });
  });

  afterEach(() => {
    consoleWarnSpy.mockClear();
    consoleWarnSpy.mockReset();
  });

  describe('getStoredStarredRepositories', () => {
    it('should return parsed repositories from localStorage', () => {
      localStorageMock.getItem.mockReturnValue(
        mockLocalStorageData.starredRepositories
      );

      const result = getStoredStarredRepositories();

      expect(localStorageMock.getItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STARRED_REPOSITORIES
      );
      expect(result).toEqual(mockStarredRepositories);
    });

    it('should return empty array when no data in localStorage', () => {
      localStorageMock.getItem.mockReturnValue(null);

      const result = getStoredStarredRepositories();

      expect(result).toEqual([]);
    });

    it('should return empty array when localStorage contains invalid JSON', () => {
      localStorageMock.getItem.mockReturnValue(
        mockLocalStorageData.invalidJson
      );

      const result = getStoredStarredRepositories();

      expect(result).toEqual([]);
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        'Failed to parse starred repositories from storage',
        expect.any(Error)
      );
    });

    it('should return empty array when localStorage contains non-array data', () => {
      localStorageMock.getItem.mockReturnValue('{"not": "an array"}');

      const result = getStoredStarredRepositories();

      expect(result).toEqual([]);
    });

    it('should handle localStorage errors gracefully', () => {
      localStorageMock.getItem.mockImplementation(() => {
        throw new Error('localStorage error');
      });

      const result = getStoredStarredRepositories();

      expect(result).toEqual([]);
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        expect.stringContaining('Failed to get item from localStorage'),
        expect.any(Error)
      );
    });
  });

  describe('setStoredStarredRepositories', () => {
    it('should save repositories to localStorage', () => {
      localStorageMock.setItem.mockReturnValue(undefined);

      const result = setStoredStarredRepositories(mockStarredRepositories);

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STARRED_REPOSITORIES,
        JSON.stringify(mockStarredRepositories)
      );
      expect(result).toBe(true);
    });

    it('should handle localStorage errors gracefully', () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('localStorage error');
      });

      const result = setStoredStarredRepositories(mockStarredRepositories);

      expect(result).toBe(false);
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        `Failed to set item in localStorage: ${STORAGE_KEYS.STARRED_REPOSITORIES}`,
        expect.any(Error)
      );
    });

    it('should handle JSON serialization errors', () => {
      /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
      const circularRef: any = {};
      circularRef.self = circularRef;

      const result = setStoredStarredRepositories([circularRef]);

      expect(result).toBe(false);
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        'Failed to save starred repositories to storage',
        expect.any(Error)
      );
    });
  });

  describe('addStarredRepository', () => {
    it('should add new repository to the beginning of the list', () => {
      const existingRepos = [mockStarredRepositories[1]];
      localStorageMock.getItem.mockReturnValue(JSON.stringify(existingRepos));
      localStorageMock.setItem.mockReturnValue(undefined);

      const result = addStarredRepository(mockStarredRepositories[0]);

      expect(result).toBe(true);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STARRED_REPOSITORIES,
        JSON.stringify([mockStarredRepositories[0], ...existingRepos])
      );
    });

    it('should not add duplicate repository', () => {
      localStorageMock.getItem.mockReturnValue(
        JSON.stringify(mockStarredRepositories)
      );

      const result = addStarredRepository(mockStarredRepositories[0]);

      expect(result).toBe(true);
      expect(localStorageMock.setItem).not.toHaveBeenCalled();
    });

    it('should handle empty repository list', () => {
      localStorageMock.getItem.mockReturnValue(JSON.stringify([]));
      localStorageMock.setItem.mockReturnValue(undefined);

      const result = addStarredRepository(mockStarredRepositories[0]);

      expect(result).toBe(true);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STARRED_REPOSITORIES,
        JSON.stringify([mockStarredRepositories[0]])
      );
    });
  });

  describe('removeStarredRepository', () => {
    it('should remove repository by id', () => {
      localStorageMock.getItem.mockReturnValue(
        JSON.stringify(mockStarredRepositories)
      );
      localStorageMock.setItem.mockReturnValue(undefined);

      const result = removeStarredRepository(mockStarredRepositories[0].id);

      expect(result).toBe(true);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STARRED_REPOSITORIES,
        JSON.stringify(mockStarredRepositories.slice(1))
      );
    });

    it('should handle non-existent repository id', () => {
      localStorageMock.getItem.mockReturnValue(
        JSON.stringify(mockStarredRepositories)
      );
      localStorageMock.setItem.mockReturnValue(undefined);

      const result = removeStarredRepository(999999);

      expect(result).toBe(true);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STARRED_REPOSITORIES,
        JSON.stringify(mockStarredRepositories)
      );
    });

    it('should handle empty repository list', () => {
      localStorageMock.getItem.mockReturnValue(JSON.stringify([]));
      localStorageMock.setItem.mockReturnValue(undefined);

      const result = removeStarredRepository(123);

      expect(result).toBe(true);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STARRED_REPOSITORIES,
        JSON.stringify([])
      );
    });
  });

  describe('clearAllStorage', () => {
    it('should remove all application keys from localStorage', () => {
      localStorageMock.removeItem.mockReturnValue(undefined);

      const result = clearAllStorage();

      expect(localStorageMock.removeItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STARRED_REPOSITORIES
      );
      expect(localStorageMock.removeItem).toHaveBeenCalledWith(
        STORAGE_KEYS.THEME_PREFERENCE
      );
      expect(result).toBe(true);
    });

    it('should return false if any removal fails', () => {
      localStorageMock.removeItem
        .mockReturnValueOnce(undefined)
        .mockImplementationOnce(() => {
          throw new Error('localStorage error');
        });

      const result = clearAllStorage();

      expect(result).toBe(false);
    });

    it('should handle localStorage errors gracefully', () => {
      localStorageMock.removeItem.mockImplementation(() => {
        throw new Error('localStorage error');
      });

      const result = clearAllStorage();

      expect(result).toBe(false);
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        `Failed to remove item from localStorage: ${STORAGE_KEYS.STARRED_REPOSITORIES}`,
        expect.any(Error)
      );
    });
  });

  describe('setupStorageSync', () => {
    let mockAddEventListener: ReturnType<typeof vi.fn>;
    let mockRemoveEventListener: ReturnType<typeof vi.fn>;

    beforeEach(() => {
      mockAddEventListener = vi.fn();
      mockRemoveEventListener = vi.fn();

      Object.defineProperty(window, 'addEventListener', {
        value: mockAddEventListener,
        writable: true,
      });

      Object.defineProperty(window, 'removeEventListener', {
        value: mockRemoveEventListener,
        writable: true,
      });
    });

    it('should set up storage event listener', () => {
      const callback = vi.fn();

      setupStorageSync(callback);

      expect(mockAddEventListener).toHaveBeenCalledWith(
        'storage',
        expect.any(Function)
      );
    });

    it('should return cleanup function that removes event listener', () => {
      const callback = vi.fn();

      const cleanup = setupStorageSync(callback);
      cleanup();

      expect(mockRemoveEventListener).toHaveBeenCalledWith(
        'storage',
        expect.any(Function)
      );
    });

    it('should call callback when storage event occurs for app keys', () => {
      const callback = vi.fn();
      let storageHandler: (event: StorageEvent) => void;

      mockAddEventListener.mockImplementation((event, handler) => {
        if (event === 'storage') {
          storageHandler = handler;
        }
      });

      setupStorageSync(callback);

      const mockEvent = {
        key: STORAGE_KEYS.STARRED_REPOSITORIES,
      } as StorageEvent;

      storageHandler!(mockEvent);

      expect(callback).toHaveBeenCalledTimes(1);
    });

    it('should not call callback for non-app storage keys', () => {
      const callback = vi.fn();
      let storageHandler: (event: StorageEvent) => void;

      mockAddEventListener.mockImplementation((event, handler) => {
        if (event === 'storage') {
          storageHandler = handler;
        }
      });

      setupStorageSync(callback);

      const mockEvent = {
        key: 'some-other-key',
      } as StorageEvent;

      storageHandler!(mockEvent);

      expect(callback).not.toHaveBeenCalled();
    });

    it('should handle events with null key', () => {
      const callback = vi.fn();
      let storageHandler: (event: StorageEvent) => void;

      mockAddEventListener.mockImplementation((event, handler) => {
        if (event === 'storage') {
          storageHandler = handler;
        }
      });

      setupStorageSync(callback);

      const mockEvent = {
        key: null,
      } as StorageEvent;

      expect(() => storageHandler!(mockEvent)).not.toThrow();
      expect(callback).not.toHaveBeenCalled();
    });
  });
});
