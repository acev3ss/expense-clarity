# src/model/csv.ts

> CSV backup format: semicolons and decimal commas, as Spanish spreadsheets expect.

| Field | Value |
|---|---|
| Type | source |
| Language | TypeScript |
| Lines | 70 |

## Purpose

CSV backup format: semicolons and decimal commas, as Spanish spreadsheets expect.

## Contents

| Item | Kind | Description |
|---|---|---|
| `toCsv` | function | Writes expenses as CSV. |
| `fromCsv` | function | Reads expenses from CSV. The whole file is rejected if any row is wrong. |

## Dependencies

- Uses: [`src/model/dates.ts`](dates.ts.md), [`src/model/money.ts`](money.ts.md), [`src/model/types.ts`](types.ts.md)
- Used by: [`src/ui/backup-panel.ts`](../ui/backup-panel.ts.md), [`tests/model/csv.test.ts`](../../tests/model/csv.test.ts.md), [`tests/ui/backup-panel.test.ts`](../../tests/ui/backup-panel.test.ts.md)

## Usage

Imported by the files listed above.

## Notes

- `fromCsv` throws: Error with a Spanish message if the header or a row is not valid, or an id is repeated.
