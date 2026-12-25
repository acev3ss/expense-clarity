# tests/model/summary.test.ts

> Tests of monthly filtering and totals.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 27 |

## Purpose

Tests of monthly filtering and totals.

## Contents

| Item | Kind | Description |
|---|---|---|
| `monthExpenses` | test group | Group of tests |
| `keeps only the chosen month` | test | Checks that it keeps only the chosen month |
| `returns nothing for an empty month` | test | Checks that it returns nothing for an empty month |
| `summarize` | test group | Group of tests |
| `adds up by category from largest to smallest` | test | Checks that it adds up by category from largest to smallest |
| `is zero without expenses` | test | Checks that it is zero without expenses |

## Dependencies

- Uses: [`src/model/summary.ts`](../../src/model/summary.ts.md), [`tests/helpers.ts`](../helpers.ts.md), `vitest`

## Usage

`npm test`
