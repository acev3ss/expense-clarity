/**
 * Tests of the data operations.
 * @module
 */

import { describe, expect, it } from 'vitest';
import { addCategory, emptyData, isDefaultCategory, removeCategory, removeExpense, saveExpenses } from '../../src/model/data';
import { data, expense } from '../helpers';

describe('emptyData', () => {
  it('has no expenses and a fresh list of default categories', () => {
    emptyData().categories.push('x');
    expect(emptyData().expenses).toEqual([]);
    expect(emptyData().categories).not.toContain('x');
  });
});

describe('isDefaultCategory', () => {
  it('tells default categories from custom ones', () => {
    expect(isDefaultCategory('Ocio')).toBe(true);
    expect(isDefaultCategory('Gatos')).toBe(false);
  });
});

describe('saveExpenses', () => {
  it('adds new expenses', () => expect(saveExpenses(data(), [expense()]).expenses).toEqual([expense()]));
  it('replaces the expense with the same id', () => {
    const result = saveExpenses(data(expense()), [expense({ cents: 5 })]);
    expect(result.expenses).toEqual([expense({ cents: 5 })]);
  });
  it('adds unknown categories once', () => {
    const result = saveExpenses(data(), [expense({ category: 'Gatos' }), expense({ id: 'b', category: 'gatos' })]);
    expect(result.categories).toEqual(['Ocio', 'Salud', 'Gatos']);
    expect(result.expenses.map((e) => e.category)).toEqual(['Gatos', 'Gatos']);
  });
  it('keeps the data unchanged without expenses', () => expect(saveExpenses(data(), [])).toEqual(data()));
});

describe('removeExpense', () => {
  it('removes only the given id', () => {
    const result = removeExpense(data(expense(), expense({ id: 'b' })), 'a');
    expect(result.expenses.map((e) => e.id)).toEqual(['b']);
  });
});

describe('addCategory', () => {
  it('trims the name', () => expect(addCategory(data(), ' Gatos ').categories).toContain('Gatos'));
  it.each(['', '   ', 'ocio'])('ignores "%s"', (name) => expect(addCategory(data(), name)).toEqual(data()));
});

describe('removeCategory', () => {
  const custom = addCategory(data(), 'Gatos');
  it('removes an unused custom category', () => expect(removeCategory(custom, 'Gatos')).toEqual(data()));
  it('keeps a category in use', () => {
    const used = saveExpenses(custom, [expense({ category: 'Gatos' })]);
    expect(removeCategory(used, 'Gatos')).toEqual(used);
  });
  it('keeps a default category', () => expect(removeCategory(data(), 'Ocio')).toEqual(data()));
});
