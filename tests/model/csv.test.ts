/**
 * Tests of CSV writing and reading.
 * @module
 */

import { describe, expect, it } from 'vitest';
import { fromCsv, toCsv } from '../../src/model/csv';
import { expense } from '../helpers';

const header = 'id;fecha;importe;categoria;nota';

describe('toCsv', () => {
  it('writes a header and one row per expense', () =>
    expect(toCsv([expense()])).toBe(`${header}\r\na;2027-01-15;12,50;Ocio;cine\r\n`));
  it('disables spreadsheet formulas and still recovers the original text', () => {
    const list = ['=1+1', '+a', '-b', '@c', "'=d", "'e"].map((note, index) => expense({ id: `${index}`, note }));
    const text = toCsv(list);
    expect(text).toContain(";'=1+1\r\n");
    expect(text).not.toMatch(/;[=+\-@]/);
    expect(fromCsv(text)).toEqual(list);
  });
  it('writes only the header without expenses', () => expect(toCsv([])).toBe(`${header}\r\n`));
});

describe('fromCsv', () => {
  it('recovers exactly what was exported', () => {
    const list = [expense({ note: 'a;"b"\nc' }), expense({ id: 'b', note: '' })];
    expect(fromCsv(`\uFEFF${toCsv(list)}`)).toEqual(list);
  });
  it('creates an id when the row has none', () =>
    expect(fromCsv(`${header}\n;2027-01-15;3;Ocio;`)[0].id).not.toBe(''));
  it('rejects a wrong header', () => expect(() => fromCsv('a;b')).toThrow('primera línea'));
  it('rejects an empty file', () => expect(() => fromCsv('')).toThrow('primera línea'));
  it.each([
    'a;2027-01-15;3;Ocio',
    'a;2027-01-15;x;Ocio;',
    'a;2027-02-30;3;Ocio;',
    'a;2027-01-15;3; ;',
    'a;2027-01-15;3;Ocio;\na;2027-01-15;3;Ocio;',
  ])('rejects the row %j', (rows) => expect(() => fromCsv(`${header}\n${rows}`)).toThrow('no es válida'));
});
