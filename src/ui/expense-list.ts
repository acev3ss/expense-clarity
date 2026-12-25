/**
 * Table with the expenses of the chosen month.
 * @module
 */

import { removeExpense } from '../model/data';
import { formatAmount } from '../model/money';
import { monthExpenses } from '../model/summary';
import type { Change, Data, Expense } from '../model/types';
import { button, el, section } from './dom';

/**
 * Mounts the expense table.
 *
 * @param root - Parent element.
 * @param change - Saves a deletion.
 * @param edit - Called with the expense to edit.
 * @returns A function that draws the month, newest first.
 */
export function mountExpenseList(root: HTMLElement, change: Change, edit: (expense: Expense) => void) {
  const content = el('div');
  section(root, 'Gastos del mes', content);

  /** Builds the row of one expense with its actions. */
  const row = (expense: Expense) => {
    const label = `${expense.category}, ${formatAmount(expense.cents)}, ${expense.date}`;
    const editButton = button('Editar', () => edit(expense), { ariaLabel: `Editar ${label}` });
    const deleteButton = button(
      'Borrar',
      () => {
        if (confirm(`¿Borrar el gasto ${label}?`)) change((data) => removeExpense(data, expense.id));
      },
      { ariaLabel: `Borrar ${label}` },
    );
    return el(
      'tr',
      {},
      el('td', {}, expense.date),
      el('td', {}, expense.category),
      el('td', {}, expense.note),
      el('td', { className: 'amount' }, formatAmount(expense.cents)),
      el('td', {}, editButton, deleteButton),
    );
  };

  return (data: Data, month: string) => {
    const expenses = monthExpenses(data.expenses, month).sort((a, b) => b.date.localeCompare(a.date));
    const head = ['Fecha', 'Categoría', 'Nota', 'Importe', 'Acciones'].map((text) => el('th', { scope: 'col' }, text));
    content.replaceChildren(
      expenses.length
        ? el('table', {}, el('thead', {}, el('tr', {}, ...head)), el('tbody', {}, ...expenses.map(row)))
        : el('p', {}, 'No hay gastos en este mes.'),
    );
  };
}
