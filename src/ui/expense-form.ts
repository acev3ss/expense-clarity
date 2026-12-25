/**
 * Form to add and edit expenses.
 * @module
 */

import { saveExpenses } from '../model/data';
import { isDate, today } from '../model/dates';
import { amountText, parseAmount } from '../model/money';
import type { Change, Data, Expense } from '../model/types';
import { button, el, section } from './dom';

/** Label of the submit button when not editing. */
const ADD_LABEL = 'Añadir gasto';

/**
 * Mounts the expense form.
 *
 * @param root - Parent element.
 * @param change - Saves the added or edited expense.
 * @returns `render` to refresh the categories and `edit` to load an expense.
 */
export function mountExpenseForm(root: HTMLElement, change: Change) {
  const amount = el('input', { name: 'amount', inputMode: 'decimal', required: true, autocomplete: 'off' });
  const date = el('input', { type: 'date', name: 'date', required: true, max: '9999-12-31', value: today() });
  const category = el('select', { name: 'category' });
  const note = el('input', { name: 'note', maxLength: 200, autocomplete: 'off' });
  const submit = el('button', { type: 'submit' }, ADD_LABEL);
  const cancel = button('Cancelar', () => finish(), { hidden: true });
  const form = el(
    'form',
    {},
    el('label', {}, 'Importe (€)', amount),
    el('label', {}, 'Fecha', date),
    el('label', {}, 'Categoría', category),
    el('label', {}, 'Nota', note),
    submit,
    cancel,
  );
  let editing: string | null = null;

  /** Leaves edit mode and clears amount and note; date and category stay. */
  function finish() {
    editing = null;
    amount.value = note.value = '';
    submit.textContent = ADD_LABEL;
    cancel.hidden = true;
    amount.focus();
  }

  amount.addEventListener('input', () => amount.setCustomValidity(''));
  date.addEventListener('input', () => date.setCustomValidity(''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const cents = parseAmount(amount.value);
    if (cents === null) {
      amount.setCustomValidity('Escribe un importe mayor que cero, como 12,50.');
      amount.reportValidity();
      return;
    }
    // An unreadable date would make the whole stored data look damaged.
    if (!isDate(date.value)) {
      date.setCustomValidity('Escribe una fecha válida, con un año de cuatro cifras.');
      date.reportValidity();
      return;
    }
    const expense: Expense = {
      id: editing ?? crypto.randomUUID(),
      date: date.value,
      cents,
      category: category.value,
      note: note.value.trim(),
    };
    change((data) => saveExpenses(data, [expense]));
    finish();
  });
  section(root, 'Gasto', form);

  return {
    /** Lists the categories, keeping the selected one. */
    render(data: Data) {
      const selected = category.value;
      category.replaceChildren(...data.categories.map((name) => el('option', {}, name)));
      if (data.categories.includes(selected)) category.value = selected;
    },
    /** Fills the form with an expense to change it. */
    edit(expense: Expense) {
      editing = expense.id;
      amount.value = amountText(expense.cents);
      date.value = expense.date;
      category.value = expense.category;
      note.value = expense.note;
      submit.textContent = 'Guardar cambios';
      cancel.hidden = false;
      amount.focus();
    },
  };
}
