import { isDate } from './dates';
import { amountText, parseAmount } from './money';
import type { Expense } from './types';

const HEADER = 'id;fecha;importe;categoria;nota';

const quote = (field: string) => (/[;"\r\n]/.test(field) ? `"${field.replaceAll('"', '""')}"` : field);

export function toCsv(expenses: Expense[]): string {
  const rows = expenses.map((e) => [e.id, e.date, amountText(e.cents), e.category, e.note].map(quote).join(';'));
  return [HEADER, ...rows].join('\r\n') + '\r\n';
}

function parseRows(text: string): string[][] {
  const rows: string[][] = [[]];
  for (const [, quoted, plain, end] of text.matchAll(/(?:"((?:[^"]|"")*)"|([^;\r\n]*))(;|\r?\n|$)/g)) {
    rows.at(-1)!.push(quoted?.replaceAll('""', '"') ?? plain);
    if (end !== ';') rows.push([]);
  }
  return rows.filter((row) => row.some((field) => field !== ''));
}

export function fromCsv(text: string): Expense[] {
  const [header, ...rows] = parseRows(text.replace(/^\uFEFF/, ''));
  if (header?.join(';') !== HEADER) throw new Error(`La primera línea debe ser "${HEADER}".`);
  const ids = new Set<string>();
  return rows.map((row, index) => {
    const [id, date, amount, category, note = ''] = row;
    const cents = parseAmount(amount ?? '');
    const key = id || crypto.randomUUID();
    if (row.length !== 5 || cents === null || !isDate(date) || !category.trim() || ids.has(key)) {
      throw new Error(`La fila ${index + 2} no es válida.`);
    }
    ids.add(key);
    return { id: key, date, cents, category: category.trim(), note };
  });
}
