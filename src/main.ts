import './styles.css';
import { today } from './model/dates';
import type { Change, Data } from './model/types';
import { load, save, STORAGE_KEY } from './storage/repository';
import { mountExpenseForm } from './ui/expense-form';
import { mountExpenseList } from './ui/expense-list';
import { mountBackupPanel } from './ui/backup-panel';
import { mountSummary } from './ui/summary-view';
import { mountCategoryPanel } from './ui/category-panel';

const main = document.querySelector('main')!;
const month = document.querySelector<HTMLInputElement>('#month')!;
const error = document.querySelector<HTMLElement>('#error')!;
const renderers: ((data: Data, month: string) => void)[] = [];

const refresh = () => {
  const data = load();
  renderers.forEach((render) => render(data, month.value));
};

const change: Change = (update) => {
  try {
    save(update(load()));
    error.textContent = '';
  } catch {
    error.textContent = 'No se han podido guardar los datos en este navegador.';
  }
  refresh();
};

const form = mountExpenseForm(main, change);
renderers.push(form.render, mountSummary(main), mountExpenseList(main, change, form.edit));

renderers.push(mountCategoryPanel(main, change));

mountBackupPanel(main, change);

month.value = today().slice(0, 7);
month.addEventListener('change', refresh);
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) refresh();
});
refresh();
