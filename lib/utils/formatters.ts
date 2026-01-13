import { formatDistanceToNow, format, parseISO } from 'date-fns';

/**
 * Format currency in CHF
 * @param value - Numeric value
 * @returns Formatted currency string (e.g., "CHF 48,500")
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('de-CH', {
    style: 'currency',
    currency: 'CHF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format currency without symbol (for compact display)
 * @param value - Numeric value
 * @returns Formatted number string (e.g., "48,500")
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('de-CH', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format date in a human-readable relative format
 * @param dateString - ISO date string
 * @returns Relative date string (e.g., "2 days ago", "in 3 weeks")
 */
export function formatRelativeDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return formatDistanceToNow(date, { addSuffix: true });
  } catch (error) {
    console.error('Error formatting relative date:', error);
    return dateString;
  }
}

/**
 * Format date in absolute format
 * @param dateString - ISO date string
 * @param formatString - Date format string (default: 'PP' for localized date)
 * @returns Formatted date string (e.g., "Mar 15, 2026")
 */
export function formatDate(dateString: string, formatString: string = 'PP'): string {
  try {
    const date = parseISO(dateString);
    return format(date, formatString);
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
}

/**
 * Format date for display in cards (combines absolute and relative)
 * @param dateString - ISO date string
 * @returns Formatted string with both formats (e.g., "Mar 15, 2026 (in 2 months)")
 */
export function formatEventDate(dateString: string): string {
  try {
    const absolute = formatDate(dateString, 'PP');
    const relative = formatRelativeDate(dateString);
    return `${absolute} (${relative})`;
  } catch (error) {
    console.error('Error formatting event date:', error);
    return dateString;
  }
}

/**
 * Format date for input fields (YYYY-MM-DD)
 * @param dateString - ISO date string or Date object
 * @returns Date string in YYYY-MM-DD format
 */
export function formatInputDate(dateString: string | Date): string {
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
    return format(date, 'yyyy-MM-dd');
  } catch (error) {
    console.error('Error formatting input date:', error);
    return '';
  }
}

/**
 * Format timestamp for "updated at" displays
 * @param dateString - ISO date string
 * @returns Formatted timestamp (e.g., "Updated 2 hours ago")
 */
export function formatTimestamp(dateString: string): string {
  return `Updated ${formatRelativeDate(dateString)}`;
}
