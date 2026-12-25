/**
 * Composes the app: mounts every panel and redraws them when data or month change.
 * @module
 */

import { today } from './model/dates';
import type { Change, Data } from './model/types';
import { load, save, STORAGE_KEY } from './storage/repository';
import { mountBackupPanel } from './ui/backup-panel';
import { mountCategoryPanel } from './ui/category-panel';
import { mountExpenseForm } from './ui/expense-form';
import { mountExpenseList } from './ui/expense-list';
import { mountSummary } from './ui/summary-view';

/** Shown when the stored data cannot be used. */
const DAMAGED_MESSAGE = 'Los datos guardados están dañados. Se ha apartado una copia antes de empezar de cero.';
/** Shown when the browser does not let the data be read. */
const READ_MESSAGE = 'No se han podido leer los datos de este navegador.';
/** Shown when the browser refuses to store the data. */
const SAVE_MESSAGE = 'No se han podido guardar los datos en este navegador.';

/**
 * Mounts the app and draws it for the first time.
 *
 * @param main - Element that receives the panels.
 * @param month - Month picker (`YYYY-MM`); it is filled with the current month when empty.
 * @param error - Element where storage problems are written.
 */
export function startApp(main: HTMLElement, month: HTMLInputElement, error: HTMLElement): void {
  /** Returns the current month as `YYYY-MM`. */
  const currentMonth = () => today().slice(0, 7);
  /** Loads the stored data, reporting damaged data in the error element. */
  const read = () => load(localStorage, () => (error.textContent = DAMAGED_MESSAGE));
  const renderers: ((data: Data, month: string) => void)[] = [];

  /** Redraws every panel with fresh data and the chosen month. */
  const refresh = () => {
    month.value ||= currentMonth();
    try {
      const data = read();
      renderers.forEach((render) => render(data, month.value));
    } catch {
      error.textContent = READ_MESSAGE;
    }
  };

  /**
   * Applies an update to the latest stored data, saves it and redraws.
   * Reading again before writing keeps changes made in other tabs.
   *
   * @param update - Returns the new data from the current one.
   */
  const change: Change = (update) => {
    try {
      error.textContent = '';
      save(update(read()));
    } catch {
      error.textContent = SAVE_MESSAGE;
    }
    refresh();
  };

  const form = mountExpenseForm(main, change);
  renderers.push(form.render, mountSummary(main), mountExpenseList(main, change, form.edit));
  renderers.push(mountCategoryPanel(main, change));
  mountBackupPanel(main, change, read);

  month.addEventListener('change', refresh);
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) refresh();
  });
  refresh();
}
