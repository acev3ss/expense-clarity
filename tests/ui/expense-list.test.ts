// @vitest-environment happy-dom
/**
 * Tests of the expense table.
 * @module
 */

import { describe, expect, it, vi } from 'vitest';
import type { Data } from '../../src/model/types';
import { mountExpenseList } from '../../src/ui/expense-list';
import { byText, data, expense, root } from '../helpers';

/** Mounts the table for January 2027 and records changes and edit requests. */
const mount = (initial: Data) => {
  const context = { state: initial, edit: vi.fn() };
  const render = mountExpenseList(root(), (update) => (context.state = update(context.state)), context.edit);
  render(initial, '2027-01');
  return context;
};

describe('mountExpenseList', () => {
  it('says when the month has no expenses', () => {
    mount(data());
    expect(document.body.textContent).toContain('No hay gastos');
  });

  it('lists the newest first', () => {
    mount(data(expense({ date: '2027-01-01' }), expense({ id: 'b', date: '2027-01-20' })));
    const dates = [...document.querySelectorAll('tbody tr td:first-child')].map((td) => td.textContent);
    expect(dates).toEqual(['2027-01-20', '2027-01-01']);
  });

  it('asks to edit the chosen expense', () => {
    const context = mount(data(expense()));
    byText('button', 'Editar').click();
    expect(context.edit).toHaveBeenCalledWith(expense());
  });

  it.each([[true, 0], [false, 1]])('deletes only when confirmed (%s)', (answer, left) => {
    vi.stubGlobal('confirm', () => answer);
    const context = mount(data(expense()));
    byText('button', 'Borrar').click();
    expect(context.state.expenses).toHaveLength(left);
    vi.unstubAllGlobals();
  });
});
