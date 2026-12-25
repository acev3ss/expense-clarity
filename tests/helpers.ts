import type { Data, Expense } from '../src/model/types';

export const expense = (over: Partial<Expense> = {}): Expense => ({
  id: 'a',
  date: '2027-01-15',
  cents: 1250,
  category: 'Ocio',
  note: 'cine',
  ...over,
});

export const data = (...expenses: Expense[]): Data => ({ expenses, categories: ['Ocio', 'Salud'] });

export const root = () => {
  document.body.innerHTML = '<main></main>';
  return document.querySelector('main')!;
};

export const byText = <T extends HTMLElement = HTMLElement>(selector: string, text: string) =>
  [...document.querySelectorAll<T>(selector)].find((element) => element.textContent === text)!;

export const field = <T extends HTMLElement = HTMLInputElement>(name: string) =>
  document.querySelector<T>(`[name="${name}"]`)!;

export const submit = (form: HTMLFormElement) => form.dispatchEvent(new Event('submit', { cancelable: true }));
