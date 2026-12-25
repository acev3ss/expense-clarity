/**
 * Monthly total and share of each category, drawn with meter bars.
 * @module
 */

import { formatAmount } from '../model/money';
import { monthExpenses, summarize } from '../model/summary';
import type { Data } from '../model/types';
import { el, section } from './dom';

/**
 * Mounts the summary.
 *
 * @param root - Parent element.
 * @returns A function that draws the summary of a month.
 */
export function mountSummary(root: HTMLElement) {
  const content = el('div');
  section(root, 'Resumen del mes', content);

  return (data: Data, month: string) => {
    const { total, categories } = summarize(monthExpenses(data.expenses, month));
    const rows = categories.map(({ category, cents }) =>
      el(
        'tr',
        {},
        el('th', { scope: 'row' }, category),
        el('td', {}, el('meter', { max: total, value: cents, ariaLabel: category })),
        el('td', { className: 'amount' }, `${Math.round((cents / total) * 100)} %`),
        el('td', { className: 'amount' }, formatAmount(cents)),
      ),
    );
    content.replaceChildren(
      el('p', {}, 'Total: ', el('strong', {}, formatAmount(total))),
      el('table', {}, el('tbody', {}, ...rows)),
    );
  };
}
