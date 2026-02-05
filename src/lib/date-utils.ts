/**
 * Date utility functions for consistent date handling across the application
 */

/**
 * Safely converts a date string or Date object to a Date object
 * @param date - Date string or Date object
 * @returns Date object
 */
export function toDate(date: string | Date): Date {
    return new Date(date);
}

/**
 * Formats a date as "time ago" (e.g., "2h ago", "3 days ago")
 * @param date - Date string or Date object
 * @returns Formatted time ago string
 */
export function formatTimeAgo(date: string | Date): string {
    const now = new Date();
    const targetDate = toDate(date);
    const diffMs = now.getTime() - targetDate.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return targetDate.toLocaleDateString();
}

/**
 * Formats due date with relative timing (e.g., "Due today", "Due in 3 days", "Overdue")
 * @param date - Date string or Date object
 * @returns Formatted due date string
 */
export function formatDueDate(date: string | Date): string {
    const now = new Date();
    const dueDate = toDate(date);
    const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
}

/**
 * Calculates days until due date
 * @param date - Date string or Date object
 * @returns Number of days until due (negative if overdue)
 */
export function getDaysUntilDue(date: string | Date): number {
    const now = new Date();
    const dueDate = toDate(date);
    return Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

/**
 * Checks if a date is overdue
 * @param date - Date string or Date object
 * @returns True if the date is in the past
 */
export function isOverdue(date: string | Date): boolean {
    return getDaysUntilDue(date) < 0;
}

/**
 * Checks if a date is due soon (within specified days)
 * @param date - Date string or Date object
 * @param days - Number of days to consider as "soon" (default: 3)
 * @returns True if due within the specified days
 */
export function isDueSoon(date: string | Date, days: number = 3): boolean {
    const daysUntil = getDaysUntilDue(date);
    return daysUntil >= 0 && daysUntil <= days;
}