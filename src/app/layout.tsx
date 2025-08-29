import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Inter } from 'next/font/google';
import { AppProviders } from '@/providers/AppProviders';
import { THEME, STORAGE_KEYS } from '@/constants';
import type { ThemePreference } from '@/types';
import '@/styles/globals.scss';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gazer - GitHub Repository Discovery',
  description:
    'Discover trending GitHub repositories and build your personal collection',
};

const resolveTheme = (preference: string): string => {
  switch (preference) {
    case THEME.OPTIONS.LIGHT:
      return THEME.CSS_VARIABLES.LIGHT;
    case THEME.OPTIONS.DARK:
      return THEME.CSS_VARIABLES.DARK;
    case THEME.OPTIONS.SYSTEM:
      // On server, default to light for system preference
      // Client-side JS can upgrade this if needed
      return THEME.CSS_VARIABLES.LIGHT;
    default:
      return THEME.CSS_VARIABLES.LIGHT;
  }
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Read theme preference from cookie
  const cookieStore = await cookies();
  const themeCookie = cookieStore.get(STORAGE_KEYS.THEME_PREFERENCE);
  const themePreference = themeCookie?.value || THEME.OPTIONS.SYSTEM;
  const resolvedTheme = resolveTheme(themePreference);

  return (
    <html
      lang="en"
      className={`${inter.variable} ${resolvedTheme}`}
      data-theme={resolvedTheme}
    >
      <body className={inter.className}>
        <AppProviders initialTheme={themePreference as ThemePreference}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
