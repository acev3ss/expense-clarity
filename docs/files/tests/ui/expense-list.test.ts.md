# tests/ui/expense-list.test.ts

> Tests of the expense table.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 45 |

## Purpose

Tests of the expense table.

## Contents

| Item | Kind | Description |
|---|---|---|
| `mountExpenseList` | test group | Group of tests |
| `says when the month has no expenses` | test | Checks that it says when the month has no expenses |
| `lists the newest first` | test | Checks that it lists the newest first |
| `asks to edit the chosen expense` | test | Checks that it asks to edit the chosen expense |
| `deletes only when confirmed (%s)` | test | Checks that it deletes only when confirmed (%s) |

## Dependencies

- Uses: [`src/model/types.ts`](../../src/model/types.ts.md), [`src/ui/expense-list.ts`](../../src/ui/expense-list.ts.md), [`tests/helpers.ts`](../helpers.ts.md), `vitest`

## Usage

`npm test`
