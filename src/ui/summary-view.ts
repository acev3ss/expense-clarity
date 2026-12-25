import { formatAmount } from '../model/money';
import { monthExpenses, summarize } from '../model/summary';
import type { Data } from '../model/types';
import { el } from './dom';

export function mountSummary(root: HTMLElement) {
  const content = el('div');
  root.append(el('section', {}, el('h2', {}, 'Resumen del mes'), content));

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
