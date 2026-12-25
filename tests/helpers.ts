/**
 * Fixtures and page queries shared by the tests.
 * @module
 */

import type { Data, Expense } from '../src/model/types';

/** Builds a valid expense; `over` replaces any of its fields. */
export const expense = (over: Partial<Expense> = {}): Expense => ({
  id: 'a',
  date: '2027-01-15',
  cents: 1250,
  category: 'Ocio',
  note: 'cine',
  ...over,
});

/** Builds data with the given expenses and two categories. */
export const data = (...expenses: Expense[]): Data => ({ expenses, categories: ['Ocio', 'Salud'] });

/** Empties the page and returns a new `main` element. */
export const root = () => {
  document.body.innerHTML = '<main></main>';
  return document.querySelector('main')!;
};

/** Finds the first element of a selector with exactly that text. */
export const byText = <T extends HTMLElement = HTMLElement>(selector: string, text: string) =>
  [...document.querySelectorAll<T>(selector)].find((element) => element.textContent === text)!;

/** Finds a form control by its name. */
export const field = <T extends HTMLElement = HTMLInputElement>(name: string) =>
  document.querySelector<T>(`[name="${name}"]`)!;

/** Sends the submit event of a form. */
export const submit = (form: HTMLFormElement) => form.dispatchEvent(new Event('submit', { cancelable: true }));
