// @vitest-environment happy-dom
/**
 * Tests of the monthly summary view.
 * @module
 */

import { describe, expect, it } from 'vitest';
import { mountSummary } from '../../src/ui/summary-view';
import { data, expense, root } from '../helpers';

describe('mountSummary', () => {
  it('shows the total and the share of each category', () => {
    mountSummary(root())(data(expense({ cents: 75 }), expense({ id: 'b', category: 'Salud', cents: 25 })), '2027-01');
    expect(document.querySelector('strong')!.textContent).toMatch(/^1,00/);
    expect([...document.querySelectorAll('tr th')].map((th) => th.textContent)).toEqual(['Ocio', 'Salud']);
    expect(document.body.textContent).toContain('75 %');
  });

  it('shows zero for an empty month', () => {
    mountSummary(root())(data(), '2027-01');
    expect(document.querySelector('strong')!.textContent).toMatch(/^0,00/);
    expect(document.querySelectorAll('tr')).toHaveLength(0);
  });
});
