/**
 * Tests of amount parsing and formatting.
 * @module
 */

import { describe, expect, it } from 'vitest';
import { amountText, formatAmount, parseAmount } from '../../src/model/money';

describe('parseAmount', () => {
  it.each([['12', 1200], ['12,5', 1250], ['12.05', 1205], [' 0,01 ', 1], ['999999999,99', 99999999999]])(
    'reads %s as cents',
    (text, cents) => expect(parseAmount(text)).toBe(cents),
  );
  it.each(['', '0', '-3', '1,234', '1.234,50', 'abc', '1e3', '1000000000'])('rejects "%s"', (text) =>
    expect(parseAmount(text)).toBeNull(),
  );
});

describe('formatAmount', () => {
  it('formats cents as euros', () => expect(formatAmount(1250)).toMatch(/^12,50\s€$/));
});

describe('amountText', () => {
  it('writes two decimals with a comma', () => expect(amountText(5)).toBe('0,05'));
});
