import { fromCsv, toCsv } from '../model/csv';
import { saveExpenses } from '../model/data';
import { today } from '../model/dates';
import type { Change } from '../model/types';
import { load } from '../storage/repository';
import { el } from './dom';

export function mountBackupPanel(root: HTMLElement, change: Change) {
  const download = el('button', { type: 'button' }, 'Exportar CSV');
  const file = el('input', { type: 'file', accept: '.csv,text/csv' });
  const status = el('p', { role: 'status' });
  root.append(
    el('section', {}, el('h2', {}, 'Copia de seguridad'), download, el('label', {}, 'Importar CSV', file), status),
  );

  download.addEventListener('click', () => {
    const blob = new Blob(['\uFEFF', toCsv(load().expenses)], { type: 'text/csv;charset=utf-8' });
    const link = el('a', { href: URL.createObjectURL(blob), download: `gastoclaro-${today()}.csv` });
    link.click();
    URL.revokeObjectURL(link.href);
  });

  file.addEventListener('change', async () => {
    const selected = file.files?.[0];
    if (!selected) return;
    try {
      const expenses = fromCsv(await selected.text());
      change((data) => saveExpenses(data, expenses));
      status.textContent = `Gastos leídos del archivo: ${expenses.length}.`;
    } catch (error) {
      status.textContent = `No se ha importado nada. ${(error as Error).message}`;
    }
    file.value = '';
  });
}
