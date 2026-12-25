import type { Expense } from './types';

export function monthExpenses(expenses: Expense[], month: string): Expense[] {
  return expenses.filter((expense) => expense.date.startsWith(`${month}-`));
}

export function summarize(expenses: Expense[]) {
  const totals = new Map<string, number>();
  for (const { category, cents } of expenses) totals.set(category, (totals.get(category) ?? 0) + cents);
  return {
    total: expenses.reduce((sum, expense) => sum + expense.cents, 0),
    categories: [...totals].map(([category, cents]) => ({ category, cents })).sort((a, b) => b.cents - a.cents),
  };
}
