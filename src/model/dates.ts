/**
 * Helpers for dates written as `YYYY-MM-DD`.
 * @module
 */

/**
 * Returns a date in local time (not UTC).
 *
 * @param now - Moment to convert; defaults to the current one.
 * @returns The date as `YYYY-MM-DD`.
 */
export function today(now = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/**
 * Checks that a text is a real calendar date.
 *
 * @param text - Text to check.
 * @returns `true` for an existing date written as `YYYY-MM-DD`.
 */
export function isDate(text: string): boolean {
  // The round trip rejects days that do not exist, such as 30 February.
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && new Date(`${text}T00:00:00Z`).toJSON()?.slice(0, 10) === text;
}
