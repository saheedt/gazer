import numeral from 'numeral';

/**
 * Format a number with appropriate suffixes (K, M, B)
 * @param num - The number to format
 * @returns Formatted number string
 */
export const formatNumber = (num: number): string => {
  if (num >= 1000000000) {
    return numeral(num).format('0.0a').toUpperCase();
  } else if (num >= 1000000) {
    return numeral(num).format('0.0a').toUpperCase();
  } else if (num >= 1000) {
    return numeral(num).format('0.0a').toUpperCase();
  }
  return numeral(num).format('0,0');
};

/**
 * Truncate text to specified length with ellipsis
 * @param text - The text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text string
 */
export const truncateText = (text: string, maxLength: number = 100): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

/**
 * Format programming language name for display
 * @param language - The language string
 * @returns Formatted language name
 */
export const formatLanguageName = (language: string | null): string => {
  if (!language) return 'Unknown';
  return language.charAt(0).toUpperCase() + language.slice(1);
};
