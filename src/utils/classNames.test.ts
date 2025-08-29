import { describe, it, expect } from 'vitest';
import { cn, clsx } from './classNames';
import { mockClassNames } from '@/__mocks__/data';

describe('Class Name Utilities', () => {
  describe('cn', () => {
    it('should join valid class names with spaces', () => {
      const result = cn(
        mockClassNames.base,
        mockClassNames.conditional,
        mockClassNames.additional
      );
      expect(result).toBe('base-class conditional-class additional-class');
    });

    it('should filter out falsy values', () => {
      const result = cn(
        mockClassNames.base,
        mockClassNames.undefined,
        mockClassNames.null,
        mockClassNames.false,
        mockClassNames.empty,
        mockClassNames.conditional
      );
      expect(result).toBe('base-class conditional-class');
    });

    it('should handle empty input', () => {
      expect(cn()).toBe('');
    });

    it('should handle all falsy values', () => {
      const result = cn(
        mockClassNames.undefined,
        mockClassNames.null,
        mockClassNames.false,
        mockClassNames.empty
      );
      expect(result).toBe('');
    });

    it('should handle single class name', () => {
      expect(cn(mockClassNames.base)).toBe('base-class');
    });

    it('should handle mixed valid and invalid values', () => {
      const result = cn(
        'first',
        false,
        'second',
        null,
        'third',
        undefined,
        '',
        'fourth'
      );
      expect(result).toBe('first second third fourth');
    });
  });

  describe('clsx', () => {
    it('should combine base class with conditional classes', () => {
      const conditionals = {
        [mockClassNames.conditional]: true,
        'inactive-class': false,
        'active-class': true,
      };

      const result = clsx(
        mockClassNames.base,
        conditionals,
        mockClassNames.additional
      );

      expect(result).toBe(
        'base-class conditional-class active-class additional-class'
      );
    });

    it('should handle base class only', () => {
      const result = clsx(mockClassNames.base);
      expect(result).toBe('base-class');
    });

    it('should handle conditionals only', () => {
      const conditionals = {
        active: true,
        disabled: false,
        highlighted: true,
      };

      const result = clsx('', conditionals);
      expect(result).toBe('active highlighted');
    });

    it('should handle empty conditionals object', () => {
      const result = clsx(mockClassNames.base, {}, mockClassNames.additional);
      expect(result).toBe('base-class additional-class');
    });

    it('should handle undefined conditionals', () => {
      const result = clsx(
        mockClassNames.base,
        undefined,
        mockClassNames.additional
      );
      expect(result).toBe('base-class additional-class');
    });

    it('should handle all false conditionals', () => {
      const conditionals = {
        class1: false,
        class2: false,
        class3: false,
      };

      const result = clsx(mockClassNames.base, conditionals);
      expect(result).toBe('base-class');
    });

    it('should handle complex conditional logic', () => {
      const isActive = true;
      const isDisabled = false;
      const hasError = true;
      const isLoading = false;

      const conditionals = {
        active: isActive,
        disabled: isDisabled,
        error: hasError,
        loading: isLoading,
        'complex-state': isActive && hasError && !isDisabled,
      };

      const result = clsx('button', conditionals, 'extra-class');
      expect(result).toBe('button active error complex-state extra-class');
    });

    it('should handle falsy base class', () => {
      const conditionals = {
        conditional: true,
      };

      const result = clsx('', conditionals, 'additional');
      expect(result).toBe('conditional additional');
    });
  });
});
