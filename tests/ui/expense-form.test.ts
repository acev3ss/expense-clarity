// @vitest-environment happy-dom
/**
 * Tests of the expense form.
 * @module
 */

import { beforeEach, describe, expect, it } from 'vitest';
import type { Data } from '../../src/model/types';
import { mountExpenseForm } from '../../src/ui/expense-form';
import { byText, data, expense, field, root, submit } from '../helpers';

let state: Data;
let view: ReturnType<typeof mountExpenseForm>;
/** Returns the form under test. */
const form = () => document.querySelector('form')!;

beforeEach(() => {
  state = data();
  view = mountExpenseForm(root(), (update) => (state = update(state)));
  view.render(state);
});

describe('mountExpenseForm', () => {
  it('adds an expense and keeps date and category', () => {
    field('amount').value = '3,20';
    field('date').value = '2027-01-02';
    field<HTMLSelectElement>('category').value = 'Salud';
    field('note').value = ' pan ';
    submit(form());
    expect(state.expenses[0]).toMatchObject({ cents: 320, date: '2027-01-02', category: 'Salud', note: 'pan' });
    view.render(state);
    expect([field('amount').value, field<HTMLSelectElement>('category').value]).toEqual(['', 'Salud']);
  });

  it('rejects an invalid amount and clears the message on input', () => {
    field('amount').value = 'x';
    submit(form());
    expect(state.expenses).toEqual([]);
    expect(field('amount').validationMessage).toContain('mayor que cero');
    field('amount').dispatchEvent(new Event('input'));
    expect(field('amount').validationMessage).toBe('');
  });

  it('rejects a date it could not read back and clears the message on input', () => {
    field('amount').value = '1';
    field('date').value = '';
    submit(form());
    expect(state.expenses).toEqual([]);
    expect(field('date').validationMessage).toContain('fecha válida');
    field('date').value = '2027-01-02';
    field('date').dispatchEvent(new Event('input'));
    expect(field('date').validationMessage).toBe('');
    expect(field('date').max).toBe('9999-12-31');
  });

  it('edits an existing expense', () => {
    state = data(expense());
    view.edit(expense());
    expect(field('amount').value).toBe('12,50');
    field('amount').value = '1';
    submit(form());
    expect(state.expenses).toEqual([expense({ cents: 100 })]);
  });

  it('cancels an edit', () => {
    view.edit(expense());
    byText('button', 'Cancelar').click();
    expect(field('amount').value).toBe('');
    expect(byText('button', 'Añadir gasto')).toBeDefined();
  });
});
