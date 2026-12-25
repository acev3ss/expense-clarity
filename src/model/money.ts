/**
 * Conversion between typed amounts, whole cents and euro text.
 * @module
 */

/** Euro formatter with Spanish conventions. */
const formatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

/**
 * Reads an amount typed with a comma or a point and at most two decimals.
 *
 * @param text - Typed amount, without thousands separators, such as `12,50`.
 * @returns The amount in cents, or `null` if it is not valid or not above zero.
 */
export function parseAmount(text: string): number | null {
  const match = /^(\d{1,9})(?:[.,](\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return cents > 0 ? cents : null;
}

/**
 * Formats an amount for display.
 *
 * @param cents - Amount in cents.
 * @returns The amount as Spanish euro text, such as `12,50 €`.
 */
export const formatAmount = (cents: number) => formatter.format(cents / 100);

/**
 * Writes an amount as plain text for inputs and CSV.
 *
 * @param cents - Amount in cents.
 * @returns The amount with a comma and two decimals, such as `12,50`.
 */
export const amountText = (cents: number) => (cents / 100).toFixed(2).replace('.', ',');
