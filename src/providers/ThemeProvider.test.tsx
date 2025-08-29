import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider, useTheme, useThemeHelpers } from './ThemeProvider';
import { STORAGE_KEYS } from '@/constants';

Object.defineProperty(document, 'cookie', {
  writable: true,
  value: '',
});

const mockMatchMedia = vi.fn();
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: mockMatchMedia,
});

function TestComponent() {
  const { themePreference, setThemePreference } = useTheme();
  const { isDark, isLight, isSystem } = useThemeHelpers();

  return (
    <div>
      <span data-testid="theme-preference">{themePreference}</span>
      <span data-testid="is-dark">{isDark.toString()}</span>
      <span data-testid="is-light">{isLight.toString()}</span>
      <span data-testid="is-system">{isSystem.toString()}</span>
      <button onClick={() => setThemePreference('light')}>Set Light</button>
      <button onClick={() => setThemePreference('dark')}>Set Dark</button>
      <button onClick={() => setThemePreference('system')}>Set System</button>
    </div>
  );
}

describe('ThemeProvider Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.cookie = '';
    document.documentElement.className = '';
    document.documentElement.removeAttribute('data-theme');

    mockMatchMedia.mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
  });

  afterEach(() => {
    document.cookie = '';
    document.documentElement.className = '';
    document.documentElement.removeAttribute('data-theme');
  });

  it('should initialize with system theme by default', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-preference')).toHaveTextContent('system');
    expect(screen.getByTestId('is-system')).toHaveTextContent('true');
  });

  it('should initialize with theme from initialTheme prop', () => {
    render(
      <ThemeProvider initialTheme="dark">
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-preference')).toHaveTextContent('dark');
    expect(screen.getByTestId('is-system')).toHaveTextContent('false');
  });

  it('should read theme preference from cookie', () => {
    document.cookie = `${STORAGE_KEYS.THEME_PREFERENCE}=light; path=/`;

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-preference')).toHaveTextContent('light');
  });

  it('should change theme preference and update document', async () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-preference')).toHaveTextContent('system');

    fireEvent.click(screen.getByText('Set Light'));

    await waitFor(() => {
      expect(screen.getByTestId('theme-preference')).toHaveTextContent('light');
    });

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.classList.contains('light')).toBe(true);

    expect(document.cookie).toContain(`${STORAGE_KEYS.THEME_PREFERENCE}=light`);
  });

  it('should handle dark theme correctly', async () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByText('Set Dark'));

    await waitFor(() => {
      expect(screen.getByTestId('theme-preference')).toHaveTextContent('dark');
    });

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('should handle system theme with dark preference', async () => {
    mockMatchMedia.mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByText('Set System'));

    await waitFor(() => {
      expect(screen.getByTestId('theme-preference')).toHaveTextContent(
        'system'
      );
    });

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('should handle system theme with light preference', async () => {
    mockMatchMedia.mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByText('Set System'));

    await waitFor(() => {
      expect(screen.getByTestId('theme-preference')).toHaveTextContent(
        'system'
      );
    });

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.classList.contains('light')).toBe(true);
  });

  it('should listen to system theme changes', async () => {
    const mockAddEventListener = vi.fn();
    const mockRemoveEventListener = vi.fn();

    mockMatchMedia.mockReturnValue({
      matches: false,
      addEventListener: mockAddEventListener,
      removeEventListener: mockRemoveEventListener,
    });

    const { unmount } = render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByText('Set System'));

    await waitFor(() => {
      expect(mockAddEventListener).toHaveBeenCalledWith(
        'change',
        expect.any(Function)
      );
    });

    unmount();

    expect(mockRemoveEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function)
    );
  });

  it('should throw error when useTheme is used outside provider', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<TestComponent />);
    }).toThrow('useTheme must be used within a ThemeProvider');

    consoleSpy.mockRestore();
  });

  it('should handle invalid cookie values gracefully', () => {
    document.cookie = `${STORAGE_KEYS.THEME_PREFERENCE}=invalid-theme; path=/`;

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-preference')).toHaveTextContent('system');
  });

  it('should update theme helpers correctly', async () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByText('Set Light'));

    await waitFor(() => {
      expect(screen.getByTestId('is-light')).toHaveTextContent('true');
      expect(screen.getByTestId('is-dark')).toHaveTextContent('false');
      expect(screen.getByTestId('is-system')).toHaveTextContent('false');
    });

    fireEvent.click(screen.getByText('Set Dark'));

    await waitFor(() => {
      expect(screen.getByTestId('is-light')).toHaveTextContent('false');
      expect(screen.getByTestId('is-dark')).toHaveTextContent('true');
      expect(screen.getByTestId('is-system')).toHaveTextContent('false');
    });

    fireEvent.click(screen.getByText('Set System'));

    await waitFor(() => {
      expect(screen.getByTestId('is-system')).toHaveTextContent('true');
    });
  });
});
