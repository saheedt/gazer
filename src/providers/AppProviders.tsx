'use client';

import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { StarredRepositoriesProvider } from './StarredRepositoriesProvider';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import type { ThemePreference } from '@/types';

interface AppProvidersProps {
  children: React.ReactNode;
  initialTheme?: ThemePreference;
}

export function AppProviders({ children, initialTheme }: AppProvidersProps) {
  return (
    <ErrorBoundary level="app">
      <ThemeProvider initialTheme={initialTheme}>
        <QueryProvider>
          <StarredRepositoriesProvider>{children}</StarredRepositoriesProvider>
        </QueryProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
