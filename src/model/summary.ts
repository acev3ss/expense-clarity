/**
 * Monthly filtering and totals.
 * @module
 */

import type { Expense } from './types';

/**
 * Selects the expenses of one month.
 *
 * @param expenses - Expenses to filter.
 * @param month - Month as `YYYY-MM`.
 * @returns A new array with the matching expenses.
 */
export function monthExpenses(expenses: Expense[], month: string): Expense[] {
  return expenses.filter((expense) => expense.date.startsWith(`${month}-`));
}

/**
 * Adds up expenses in total and by category.
 *
 * @param expenses - Expenses to add up.
 * @returns The total in cents and one entry per category, largest first.
 */
export function summarize(expenses: Expense[]) {
  const totals = new Map<string, number>();
  for (const { category, cents } of expenses) totals.set(category, (totals.get(category) ?? 0) + cents);
  return {
    total: expenses.reduce((sum, expense) => sum + expense.cents, 0),
    categories: [...totals].map(([category, cents]) => ({ category, cents })).sort((a, b) => b.cents - a.cents),
  };
}
