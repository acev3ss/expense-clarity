// @vitest-environment happy-dom
/**
 * Tests of the app as a whole.
 * @module
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { startApp } from '../src/app';
import { today } from '../src/model/dates';
import { save, STORAGE_KEY } from '../src/storage/repository';
import { data, expense, field, submit } from './helpers';

/** Builds the page, starts the app and returns the month picker and error line. */
const start = () => {
  document.body.innerHTML = '<input id="month" type="month"><p></p><main></main>';
  const month = document.querySelector<HTMLInputElement>('#month')!;
  const error = document.querySelector('p')!;
  startApp(document.querySelector('main')!, month, error);
  return { month, error };
};

/** Adds an expense of 5 euros through the form. */
const add = () => {
  field('amount').value = '5';
  submit(document.querySelector('form')!);
};

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('startApp', () => {
  it('shows the current month and saves a new expense', () => {
    const { month } = start();
    expect(month.value).toBe(today().slice(0, 7));
    add();
    expect(document.querySelectorAll('tbody td')).not.toHaveLength(0);
    expect(localStorage.getItem(STORAGE_KEY)).toContain('500');
  });

  it('shows another month when chosen and recovers from an empty one', () => {
    save(data(expense({ date: '2020-05-01' })));
    const { month } = start();
    month.value = '2020-05';
    month.dispatchEvent(new Event('change'));
    expect(document.body.textContent).toContain('2020-05-01');
    month.value = '';
    month.dispatchEvent(new Event('change'));
    expect(month.value).toBe(today().slice(0, 7));
  });

  it('refreshes when another tab changes the data', () => {
    start();
    save(data(expense({ date: today() })));
    window.dispatchEvent(new StorageEvent('storage', { key: 'other' }));
    expect(document.body.textContent).toContain('No hay gastos');
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }));
    expect(document.body.textContent).not.toContain('No hay gastos');
  });

  it('reports a failed save', () => {
    const { error } = start();
    vi.spyOn(localStorage, 'setItem').mockImplementationOnce(() => {
      throw new Error('quota');
    });
    add();
    expect(error.textContent).toContain('No se han podido guardar');
  });

  it('reports storage that cannot be read', () => {
    vi.spyOn(localStorage, 'getItem').mockImplementationOnce(() => {
      throw new Error('blocked');
    });
    expect(start().error.textContent).toContain('No se han podido leer');
  });

  it('reports damaged data', () => {
    localStorage.setItem(STORAGE_KEY, '{');
    expect(start().error.textContent).toContain('dañados');
  });
});
