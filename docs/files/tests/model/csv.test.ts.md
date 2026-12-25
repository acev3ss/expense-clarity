# tests/model/csv.test.ts

> Tests of CSV writing and reading.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 41 |

## Purpose

Tests of CSV writing and reading.

## Contents

| Item | Kind | Description |
|---|---|---|
| `toCsv` | test group | Group of tests |
| `writes a header and one row per expense` | test | Checks that it writes a header and one row per expense |
| `disables spreadsheet formulas and still recovers the original text` | test | Checks that it disables spreadsheet formulas and still recovers the original text |
| `writes only the header without expenses` | test | Checks that it writes only the header without expenses |
| `fromCsv` | test group | Group of tests |
| `recovers exactly what was exported` | test | Checks that it recovers exactly what was exported |
| `creates an id when the row has none` | test | Checks that it creates an id when the row has none |
| `rejects a wrong header` | test | Checks that it rejects a wrong header |
| `rejects an empty file` | test | Checks that it rejects an empty file |

## Dependencies

- Uses: [`src/model/csv.ts`](../../src/model/csv.ts.md), [`tests/helpers.ts`](../helpers.ts.md), `vitest`

## Usage

`npm test`
