/**
 * Utility functions for the application
 */

/**
 * Safely parses a percentage value, ensuring it's within 0-100 range
 */
export const safePercentage = (value: number | undefined | null): number => {
  if (typeof value !== 'number' || isNaN(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, value));
};

/**
 * Formats a date string to a user-friendly format
 */
export const formatResetDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return dateString;
    }
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  } catch (error) {
    return dateString;
  }
};

/**
 * Safely formats a number with thousand separators
 */
export const formatNumber = (value: number | undefined | null): string => {
  if (typeof value !== 'number' || isNaN(value)) {
    return '0';
  }
  return Math.max(0, value).toLocaleString();
};

