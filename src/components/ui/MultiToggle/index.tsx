import React, { useRef, forwardRef } from 'react';
import { Button } from '@/components/ui/Button';
import styles from './MultiToggle.module.scss';

export interface ToggleOption<T> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface MultiToggleProps<T> {
  options: ToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}
/* eslint-disable  @typescript-eslint/no-explicit-any */
export const MultiToggle = forwardRef<HTMLDivElement, MultiToggleProps<any>>(
  function MultiToggle<T extends string | number>(
    {
      options,
      value,
      onChange,
      disabled = false,
      className = '',
      size = 'md',
      showLabels = true,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      ...props
    }: MultiToggleProps<T>,
    ref: React.Ref<HTMLDivElement>
  ) {
    const containerRef = useRef<HTMLDivElement>(null);

    const toggleClasses = [
      styles.multiToggle,
      styles[size],
      disabled && styles.disabled,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (disabled) return;

      const currentIndex = options.findIndex(option => option.value === value);
      let nextIndex = currentIndex;

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          event.preventDefault();
          nextIndex = (currentIndex + 1) % options.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          event.preventDefault();
          nextIndex =
            currentIndex === 0 ? options.length - 1 : currentIndex - 1;
          break;
        case 'Home':
          event.preventDefault();
          nextIndex = 0;
          break;
        case 'End':
          event.preventDefault();
          nextIndex = options.length - 1;
          break;
        default:
          return;
      }

      onChange(options[nextIndex].value);
    };

    return (
      <div
        ref={ref || containerRef}
        className={toggleClasses}
        role="radiogroup"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {options.map(option => {
          const isActive = option.value === value;

          return (
            <Button
              key={String(option.value)}
              variant="ghost"
              size={size}
              onClick={() => !disabled && onChange(option.value)}
              disabled={disabled}
              className={`${styles.option} ${isActive ? styles.active : ''}`}
              role="radio"
              aria-checked={isActive}
              aria-label={option.label}
              title={option.label}
              tabIndex={isActive ? 0 : -1}
            >
              {option.icon && (
                <span className={styles.icon}>{option.icon}</span>
              )}
              {showLabels && (
                <span className={styles.label}>{option.label}</span>
              )}
            </Button>
          );
        })}
      </div>
    );
  }
);
