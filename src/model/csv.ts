/**
 * CSV backup format: semicolons and decimal commas, as Spanish spreadsheets expect.
 * @module
 */

import { isDate } from './dates';
import { amountText, parseAmount } from './money';
import type { Expense } from './types';

/** Required first line of the file. */
const HEADER = 'id;fecha;importe;categoria;nota';

// Spreadsheets run a cell that starts with one of these as a formula. An apostrophe disables it.
const NEEDS_ESCAPE = /^'*[=+\-@\t\r]/;
const ESCAPED = /^'(?='*[=+\-@\t\r])/;

/** Disables formulas and quotes a field that holds a separator, a quote or a line break. */
const quote = (field: string) => {
  const safe = NEEDS_ESCAPE.test(field) ? `'${field}` : field;
  return /[;"\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
};

/**
 * Writes expenses as CSV.
 *
 * @param expenses - Expenses to write.
 * @returns The file text, with a header line.
 */
export function toCsv(expenses: Expense[]): string {
  const rows = expenses.map((e) => [e.id, e.date, amountText(e.cents), e.category, e.note].map(quote).join(';'));
  return [HEADER, ...rows].join('\r\n') + '\r\n';
}

/**
 * Splits CSV text into rows of fields, dropping blank rows.
 *
 * @param text - CSV text, possibly with quoted fields.
 */
function parseRows(text: string): string[][] {
  const rows: string[][] = [[]];
  for (const [, quoted, plain, end] of text.matchAll(/(?:"((?:[^"]|"")*)"|([^;\r\n]*))(;|\r?\n|$)/g)) {
    rows.at(-1)!.push(quoted?.replaceAll('""', '"') ?? plain);
    if (end !== ';') rows.push([]);
  }
  return rows.filter((row) => row.some((field) => field !== ''));
}

/**
 * Reads expenses from CSV. The whole file is rejected if any row is wrong.
 *
 * @param text - File text, with or without byte order mark.
 * @returns The expenses; rows without id get a new one.
 * @throws Error with a Spanish message if the header or a row is not valid,
 * or an id is repeated.
 */
export function fromCsv(text: string): Expense[] {
  const [header, ...rows] = parseRows(text.replace(/^\uFEFF/, ''));
  if (header?.join(';') !== HEADER) throw new Error(`La primera línea debe ser "${HEADER}".`);
  const ids = new Set<string>();
  return rows.map((row, index) => {
    const [id, date, amount, category, note = ''] = row.map((field) => field.replace(ESCAPED, ''));
    const cents = parseAmount(amount ?? '');
    const key = id || crypto.randomUUID();
    if (row.length !== 5 || cents === null || !isDate(date) || !category.trim() || ids.has(key)) {
      throw new Error(`La fila ${index + 2} no es válida.`);
    }
    ids.add(key);
    return { id: key, date, cents, category: category.trim(), note };
  });
}
