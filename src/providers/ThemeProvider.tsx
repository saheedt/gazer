'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from 'react';
import { useEffect } from 'react';
import { THEME, STORAGE_KEYS } from '@/constants';
import type { ThemePreference } from '@/types';

interface ThemeContextType {
  themePreference: ThemePreference;
  setThemePreference: (theme: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: ThemePreference;
}

const resolveTheme = (preference: ThemePreference): string => {
  switch (preference) {
    case THEME.OPTIONS.LIGHT:
      return THEME.CSS_VARIABLES.LIGHT;
    case THEME.OPTIONS.DARK:
      return THEME.CSS_VARIABLES.DARK;
    case THEME.OPTIONS.SYSTEM:
      if (typeof window !== 'undefined') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches
          ? THEME.CSS_VARIABLES.DARK
          : THEME.CSS_VARIABLES.LIGHT;
      }
      return THEME.CSS_VARIABLES.LIGHT;
    default:
      return THEME.CSS_VARIABLES.LIGHT;
  }
};

const setCookieTheme = (theme: ThemePreference): void => {
  if (typeof document !== 'undefined') {
    document.cookie = `${STORAGE_KEYS.THEME_PREFERENCE}=${theme}; path=/; max-age=31536000; SameSite=None; Secure`;
  }
};

const applyThemeToDocument = (theme: ThemePreference): void => {
  if (typeof document === 'undefined') return;

  const resolvedTheme = resolveTheme(theme);
  document.documentElement.setAttribute(THEME.ATTRIBUTE_NAME, resolvedTheme);
  document.documentElement.classList.remove(
    THEME.CSS_VARIABLES.LIGHT,
    THEME.CSS_VARIABLES.DARK
  );
  document.documentElement.classList.add(resolvedTheme);
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialTheme,
}) => {
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>(
    () => {
      if (typeof window !== 'undefined') {
        const cookies = document.cookie.split(';');
        const themeCookie = cookies.find(cookie =>
          cookie.trim().startsWith(`${STORAGE_KEYS.THEME_PREFERENCE}=`)
        );
        if (themeCookie) {
          const value = themeCookie.split('=')[1] as ThemePreference;
          if (
            value === THEME.OPTIONS.LIGHT ||
            value === THEME.OPTIONS.DARK ||
            value === THEME.OPTIONS.SYSTEM
          ) {
            return value;
          }
        }
      }
      return initialTheme || THEME.OPTIONS.SYSTEM;
    }
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (themePreference !== THEME.OPTIONS.SYSTEM) return;

    const applySystemTheme = () => {
      applyThemeToDocument(themePreference);
    };

    applySystemTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = () => {
      applyThemeToDocument(themePreference);
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [themePreference]);

  const setThemePreference = useCallback((newPreference: ThemePreference) => {
    setThemePreferenceState(newPreference);
    setCookieTheme(newPreference);
    applyThemeToDocument(newPreference);
  }, []);

  const contextValue: ThemeContextType = {
    themePreference,
    setThemePreference,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};

export const useThemeHelpers = () => {
  const { themePreference } = useTheme();

  const getCurrentTheme = (): string => {
    if (typeof document === 'undefined') return THEME.CSS_VARIABLES.LIGHT;
    return (
      document.documentElement.getAttribute(THEME.ATTRIBUTE_NAME) ||
      THEME.CSS_VARIABLES.LIGHT
    );
  };

  return {
    isDark: getCurrentTheme() === THEME.CSS_VARIABLES.DARK,
    isLight: getCurrentTheme() === THEME.CSS_VARIABLES.LIGHT,
    isSystem: themePreference === THEME.OPTIONS.SYSTEM,
    themePreference,
  };
};
