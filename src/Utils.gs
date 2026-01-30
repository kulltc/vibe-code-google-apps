/**
 * Utility functions for the application.
 * Add shared helper functions here.
 */

/**
 * Get the current user's email address.
 * @returns {string} The user's email
 */
function getCurrentUserEmail() {
  return Session.getActiveUser().getEmail();
}

/**
 * Format a date to a readable string.
 * @param {Date} date - The date to format
 * @param {string} format - Optional format string (default: 'yyyy-MM-dd')
 * @returns {string} Formatted date string
 */
function formatDate(date, format) {
  format = format || 'yyyy-MM-dd';
  return Utilities.formatDate(date, Session.getScriptTimeZone(), format);
}

/**
 * Log a message with timestamp for debugging.
 * @param {string} message - The message to log
 */
function logMessage(message) {
  console.log('[' + new Date().toISOString() + '] ' + message);
}
