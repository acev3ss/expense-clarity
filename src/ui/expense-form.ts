import { saveExpenses } from '../model/data';
import { today } from '../model/dates';
import { amountText, parseAmount } from '../model/money';
import type { Change, Data, Expense } from '../model/types';
import { el } from './dom';

export function mountExpenseForm(root: HTMLElement, change: Change) {
  const amount = el('input', { name: 'amount', inputMode: 'decimal', required: true, autocomplete: 'off' });
  const date = el('input', { type: 'date', name: 'date', required: true, value: today() });
  const category = el('select', { name: 'category' });
  const note = el('input', { name: 'note', maxLength: 200, autocomplete: 'off' });
  const submit = el('button', { type: 'submit' }, 'Añadir gasto');
  const cancel = el('button', { type: 'button', hidden: true }, 'Cancelar');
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

  const finish = () => {
    editing = null;
    amount.value = note.value = '';
    submit.textContent = 'Añadir gasto';
    cancel.hidden = true;
    amount.focus();
  };

  amount.addEventListener('input', () => amount.setCustomValidity(''));
  cancel.addEventListener('click', finish);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const cents = parseAmount(amount.value);
    if (cents === null) {
      amount.setCustomValidity('Escribe un importe mayor que cero, como 12,50.');
      amount.reportValidity();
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
  root.append(el('section', {}, el('h2', {}, 'Gasto'), form));

  return {
    render(data: Data) {
      const selected = category.value;
      category.replaceChildren(...data.categories.map((name) => el('option', {}, name)));
      if (data.categories.includes(selected)) category.value = selected;
    },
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
