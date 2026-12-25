/**
 * Tests of monthly filtering and totals.
 * @module
 */

import { describe, expect, it } from 'vitest';
import { monthExpenses, summarize } from '../../src/model/summary';
import { expense } from '../helpers';

describe('monthExpenses', () => {
  it('keeps only the chosen month', () => {
    const list = [expense(), expense({ id: 'b', date: '2027-02-01' })];
    expect(monthExpenses(list, '2027-01')).toEqual([list[0]]);
  });
  it('returns nothing for an empty month', () => expect(monthExpenses([expense()], '')).toEqual([]));
});

describe('summarize', () => {
  it('adds up by category from largest to smallest', () => {
    const list = [expense({ cents: 10 }), expense({ category: 'Salud', cents: 50 }), expense({ cents: 20 })];
    expect(summarize(list)).toEqual({
      total: 80,
      categories: [{ category: 'Salud', cents: 50 }, { category: 'Ocio', cents: 30 }],
    });
  });
  it('is zero without expenses', () => expect(summarize([])).toEqual({ total: 0, categories: [] }));
});
