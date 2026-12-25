# tests/model/money.test.ts

> Tests of amount parsing and formatting.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 25 |

## Purpose

Tests of amount parsing and formatting.

## Contents

| Item | Kind | Description |
|---|---|---|
| `parseAmount` | test group | Group of tests |
| `reads %s as cents` | test | Checks that it reads %s as cents |
| `rejects "%s"` | test | Checks that it rejects "%s" |
| `formatAmount` | test group | Group of tests |
| `formats cents as euros` | test | Checks that it formats cents as euros |
| `amountText` | test group | Group of tests |
| `writes two decimals with a comma` | test | Checks that it writes two decimals with a comma |

## Dependencies

- Uses: [`src/model/money.ts`](../../src/model/money.ts.md), `vitest`

## Usage

`npm test`
