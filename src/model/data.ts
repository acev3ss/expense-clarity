/**
 * Operations on the stored data. None of them changes its argument.
 * @module
 */

import type { Data, Expense } from './types';

/** Categories that always exist and cannot be removed. */
const DEFAULT_CATEGORIES = ['Alimentación', 'Transporte', 'Vivienda', 'Ocio', 'Salud', 'Otros'];

/** Returns the data of a first visit: no expenses and the default categories. */
export const emptyData = (): Data => ({ expenses: [], categories: [...DEFAULT_CATEGORIES] });

/**
 * Tells whether a category is one of the default ones.
 *
 * @param name - Exact category name.
 * @returns `true` for a default category.
 */
export const isDefaultCategory = (name: string) => DEFAULT_CATEGORIES.includes(name);

/**
 * Adds expenses, replacing those that share an id, and creates missing categories.
 *
 * @param data - Current data.
 * @param expenses - Expenses to add or replace.
 * @returns The new data.
 */
export function saveExpenses(data: Data, expenses: Expense[]): Data {
  const byId = new Map(data.expenses.map((expense) => [expense.id, expense]));
  let { categories } = data;
  for (const expense of expenses) {
    categories = addCategory({ ...data, categories }, expense.category).categories;
    // Reuse the existing spelling so one category is never split in two by case.
    const category = categories.find((name) => name.toLowerCase() === expense.category.toLowerCase())!;
    byId.set(expense.id, { ...expense, category });
  }
  return { categories, expenses: [...byId.values()] };
}

/**
 * Removes an expense.
 *
 * @param data - Current data.
 * @param id - Id of the expense; an unknown id changes nothing.
 * @returns The new data.
 */
export const removeExpense = (data: Data, id: string): Data => ({
  ...data,
  expenses: data.expenses.filter((expense) => expense.id !== id),
});

/**
 * Adds a category unless it is empty or already exists, ignoring case.
 *
 * @param data - Current data.
 * @param name - Category name; surrounding spaces are removed.
 * @returns The new data, or the same object if nothing was added.
 */
export function addCategory(data: Data, name: string): Data {
  const clean = name.trim();
  const exists = data.categories.some((category) => category.toLowerCase() === clean.toLowerCase());
  return !clean || exists ? data : { ...data, categories: [...data.categories, clean] };
}

/**
 * Removes a custom category that no expense uses.
 *
 * @param data - Current data.
 * @param name - Exact category name.
 * @returns The new data, or the same object if the category must stay.
 */
export function removeCategory(data: Data, name: string): Data {
  const inUse = data.expenses.some((expense) => expense.category === name);
  return inUse || isDefaultCategory(name)
    ? data
    : { ...data, categories: data.categories.filter((category) => category !== name) };
}
