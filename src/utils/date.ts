import {
  formatDistanceToNow,
  parseISO,
  isValid,
  format,
  differenceInDays,
} from 'date-fns';

/**
 * Format a date string to relative time (e.g., "2 hours ago")
 * @param dateString - ISO date string
 * @returns Formatted relative time string
 */
export const formatRelativeTime = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) {
      return 'Invalid date';
    }
    return formatDistanceToNow(date, { addSuffix: true });
  } catch {
    return 'Invalid date';
  }
};

/**
 * Get a date group key for organizing items by date
 * @param dateString - ISO date string
 * @returns Group key (e.g., "2024-01", "today", "this-week")
 */
export const getDateGroupKey = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) {
      return 'invalid';
    }

    const now = new Date();
    const daysDiff = differenceInDays(now, date);

    if (daysDiff === 0) {
      return 'today';
    } else if (daysDiff <= 7) {
      return 'this-week';
    } else if (daysDiff <= 30) {
      return 'this-month';
    } else {
      return format(date, 'yyyy-MM');
    }
  } catch {
    return 'invalid';
  }
};

/**
 * Format a group key for display
 * @param groupKey - The group key to format
 * @returns Human-readable group label
 */
export const formatGroupKey = (groupKey: string): string => {
  switch (groupKey) {
    case 'today':
      return 'Today';
    case 'this-week':
      return 'This Week';
    case 'this-month':
      return 'This Month';
    case 'invalid':
      return 'Invalid Date';
    default:
      // Handle YYYY-MM format
      if (/^\d{4}-\d{2}$/.test(groupKey)) {
        try {
          const [year, month] = groupKey.split('-');
          const date = new Date(parseInt(year), parseInt(month) - 1);
          return format(date, 'MMMM yyyy');
        } catch {
          return groupKey;
        }
      }
      return groupKey;
  }
};

/**
 * Sort function for dates in descending order (newest first)
 * @param a - First item with date property
 * @param b - Second item with date property
 * @returns Sort comparison result
 */
export const sortByDateDesc = <
  T extends { updated_at?: string; created_at?: string; starred_at?: string }
>(
  a: T,
  b: T
): number => {
  const dateA = a.starred_at || a.updated_at || a.created_at;
  const dateB = b.starred_at || b.updated_at || b.created_at;

  if (!dateA || !dateB) {
    return 0;
  }

  try {
    const parsedA = parseISO(dateA);
    const parsedB = parseISO(dateB);

    if (!isValid(parsedA) || !isValid(parsedB)) {
      return 0;
    }

    return parsedB.getTime() - parsedA.getTime();
  } catch {
    return 0;
  }
};
