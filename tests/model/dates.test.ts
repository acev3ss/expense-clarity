/**
 * Tests of the date helpers.
 * @module
 */

import { describe, expect, it } from 'vitest';
import { isDate, today } from '../../src/model/dates';

describe('today', () => {
  it('returns the local date with padding', () => expect(today(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05'));
  it('defaults to the current date', () => expect(isDate(today())).toBe(true));
});

describe('isDate', () => {
  it('accepts a leap day', () => expect(isDate('2028-02-29')).toBe(true));
  it.each(['2027-02-29', '2027-13-01', '2027-1-1', 'x', ''])('rejects "%s"', (text) =>
    expect(isDate(text)).toBe(false),
  );
});
