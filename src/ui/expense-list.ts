import { removeExpense } from '../model/data';
import { formatAmount } from '../model/money';
import { monthExpenses } from '../model/summary';
import type { Change, Data, Expense } from '../model/types';
import { el } from './dom';

export function mountExpenseList(root: HTMLElement, change: Change, edit: (expense: Expense) => void) {
  const content = el('div');
  root.append(el('section', {}, el('h2', {}, 'Gastos del mes'), content));

  const row = (expense: Expense) => {
    const label = `${expense.category}, ${formatAmount(expense.cents)}, ${expense.date}`;
    const editButton = el('button', { type: 'button', ariaLabel: `Editar ${label}` }, 'Editar');
    const deleteButton = el('button', { type: 'button', ariaLabel: `Borrar ${label}` }, 'Borrar');
    editButton.addEventListener('click', () => edit(expense));
    deleteButton.addEventListener('click', () => {
      if (confirm(`¿Borrar el gasto ${label}?`)) change((data) => removeExpense(data, expense.id));
    });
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
