import React, { forwardRef } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/providers/ThemeProvider';
import { MultiToggle } from '@/components/ui/MultiToggle';
import type { ToggleOption } from '@/components/ui/MultiToggle';
import type { ThemePreference } from '@/types';

const themeOptions: ToggleOption<ThemePreference>[] = [
  { value: 'light', label: 'Light', icon: <Sun /> },
  { value: 'dark', label: 'Dark', icon: <Moon /> },
  { value: 'system', label: 'System', icon: <Monitor /> },
];

export const ThemeToggle = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>((props, ref) => {
  const { themePreference, setThemePreference } = useTheme();

  return (
    <MultiToggle
      ref={ref}
      options={themeOptions}
      value={themePreference}
      onChange={setThemePreference}
      size="sm"
      showLabels={false}
      aria-label="Choose theme preference"
      {...props}
    />
  );
});

ThemeToggle.displayName = 'ThemeToggle';
