/**
 * Tests of the validation of stored data.
 * @module
 */

import { describe, expect, it } from 'vitest';
import { isData } from '../../src/model/validate';
import { data, expense } from '../helpers';

describe('isData', () => {
  it('accepts valid data', () => expect(isData(data(expense()))).toBe(true));
  it.each([
    ['null', null],
    ['a number', 3],
    ['missing lists', {}],
    ['bad category', { expenses: [], categories: [1] }],
    ['null expense', { expenses: [null], categories: [] }],
  ])('rejects %s', (_, value) => expect(isData(value)).toBe(false));
  it.each([{ id: 1 }, { date: '2027-02-30' }, { date: 1 }, { cents: 0 }, { cents: 1.5 }, { category: 1 }, { note: 1 }])(
    'rejects an expense with %o',
    (over) => expect(isData(data(expense(over as never)))).toBe(false),
  );
});
