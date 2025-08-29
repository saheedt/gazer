/**
 * Utility for conditionally joining class names
 * Similar to clsx but lightweight and test-friendly
 */
export const cn = (
  ...classes: (string | undefined | null | boolean)[]
): string => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Utility for conditional class names with object syntax
 */
export const clsx = (
  base: string,
  conditionals?: Record<string, boolean | undefined>,
  additional?: string
): string => {
  const conditionalClasses = conditionals
    ? Object.entries(conditionals)
        .filter(([, condition]) => condition)
        .map(([className]) => className)
        .join(' ')
    : '';

  return cn(base, conditionalClasses, additional);
};
