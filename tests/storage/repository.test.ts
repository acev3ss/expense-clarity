// @vitest-environment happy-dom
/**
 * Tests of loading and saving.
 * @module
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { emptyData } from '../../src/model/data';
import { DAMAGED_KEY, load, save, STORAGE_KEY } from '../../src/storage/repository';
import { data, expense } from '../helpers';

beforeEach(() => localStorage.clear());

describe('load and save', () => {
  it('starts empty', () => expect(load()).toEqual(emptyData()));
  it('returns what was saved', () => {
    save(data(expense()));
    expect(load()).toEqual(data(expense()));
  });
  it.each(['{', '{"expenses":1}'])('sets damaged data %s aside and reports it', (raw) => {
    localStorage.setItem(STORAGE_KEY, raw);
    const onDamaged = vi.fn();
    expect(load(localStorage, onDamaged)).toEqual(emptyData());
    expect(localStorage.getItem(DAMAGED_KEY)).toBe(raw);
    expect(onDamaged).toHaveBeenCalledOnce();
  });
  it('works with damaged data and no listener', () => {
    localStorage.setItem(STORAGE_KEY, '{');
    expect(load()).toEqual(emptyData());
  });
});
