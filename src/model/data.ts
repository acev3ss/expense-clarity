import type { Data, Expense } from './types';

const DEFAULT_CATEGORIES = ['Alimentación', 'Transporte', 'Vivienda', 'Ocio', 'Salud', 'Otros'];

export const emptyData = (): Data => ({ expenses: [], categories: [...DEFAULT_CATEGORIES] });

export const isDefaultCategory = (name: string) => DEFAULT_CATEGORIES.includes(name);

export function saveExpenses(data: Data, expenses: Expense[]): Data {
  const byId = new Map(data.expenses.map((expense) => [expense.id, expense]));
  let { categories } = data;
  for (const expense of expenses) {
    categories = addCategory({ ...data, categories }, expense.category).categories;
    const category = categories.find((name) => name.toLowerCase() === expense.category.toLowerCase())!;
    byId.set(expense.id, { ...expense, category });
  }
  return { categories, expenses: [...byId.values()] };
}

export const removeExpense = (data: Data, id: string): Data => ({
  ...data,
  expenses: data.expenses.filter((expense) => expense.id !== id),
});

export function addCategory(data: Data, name: string): Data {
  const clean = name.trim();
  const exists = data.categories.some((category) => category.toLowerCase() === clean.toLowerCase());
  return !clean || exists ? data : { ...data, categories: [...data.categories, clean] };
}

export function removeCategory(data: Data, name: string): Data {
  const inUse = data.expenses.some((expense) => expense.category === name);
  return inUse || isDefaultCategory(name)
    ? data
    : { ...data, categories: data.categories.filter((category) => category !== name) };
}
