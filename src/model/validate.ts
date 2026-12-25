/**
 * Validation of data read from storage, which cannot be trusted.
 * @module
 */

import { isDate } from './dates';
import type { Data, Expense } from './types';

/**
 * Checks that a value is a complete and valid expense.
 *
 * @param value - Parsed value of unknown shape.
 */
function isExpense(value: unknown): value is Expense {
  const e = value as Partial<Expense> | null;
  return (
    typeof e?.id === 'string' &&
    typeof e.date === 'string' &&
    isDate(e.date) &&
    Number.isSafeInteger(e.cents) &&
    e.cents! > 0 &&
    typeof e.category === 'string' &&
    typeof e.note === 'string'
  );
}

/**
 * Checks that a value has the shape of the stored data.
 *
 * @param value - Parsed value of unknown shape.
 * @returns `true` if every expense and category is valid.
 */
export function isData(value: unknown): value is Data {
  const data = value as Partial<Data> | null;
  return (
    Array.isArray(data?.expenses) &&
    data.expenses.every(isExpense) &&
    Array.isArray(data.categories) &&
    data.categories.every((category) => typeof category === 'string')
  );
}
