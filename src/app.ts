import { today } from './model/dates';
import type { Change, Data } from './model/types';
import { load, save, STORAGE_KEY } from './storage/repository';
import { mountBackupPanel } from './ui/backup-panel';
import { mountCategoryPanel } from './ui/category-panel';
import { mountExpenseForm } from './ui/expense-form';
import { mountExpenseList } from './ui/expense-list';
import { mountSummary } from './ui/summary-view';

const DAMAGED_MESSAGE = 'Los datos guardados están dañados. Se ha apartado una copia antes de empezar de cero.';
const SAVE_MESSAGE = 'No se han podido guardar los datos en este navegador.';

export function startApp(main: HTMLElement, month: HTMLInputElement, error: HTMLElement): void {
  const currentMonth = () => today().slice(0, 7);
  const read = () => load(localStorage, () => (error.textContent = DAMAGED_MESSAGE));
  const renderers: ((data: Data, month: string) => void)[] = [];

  const refresh = () => {
    month.value ||= currentMonth();
    const data = read();
    renderers.forEach((render) => render(data, month.value));
  };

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
