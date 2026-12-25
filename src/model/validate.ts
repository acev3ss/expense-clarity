import { isDate } from './dates';
import type { Data, Expense } from './types';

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

export function isData(value: unknown): value is Data {
  const data = value as Partial<Data> | null;
  return (
    Array.isArray(data?.expenses) &&
    data.expenses.every(isExpense) &&
    Array.isArray(data.categories) &&
    data.categories.every((category) => typeof category === 'string')
  );
}
