# tests/ui/expense-form.test.ts

> Tests of the expense form.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 71 |

## Purpose

Tests of the expense form.

## Contents

| Item | Kind | Description |
|---|---|---|
| `mountExpenseForm` | test group | Group of tests |
| `adds an expense and keeps date and category` | test | Checks that it adds an expense and keeps date and category |
| `rejects an invalid amount and clears the message on input` | test | Checks that it rejects an invalid amount and clears the message on input |
| `rejects a date it could not read back and clears the message on input` | test | Checks that it rejects a date it could not read back and clears the message on input |
| `edits an existing expense` | test | Checks that it edits an existing expense |
| `cancels an edit` | test | Checks that it cancels an edit |

## Dependencies

- Uses: [`src/model/types.ts`](../../src/model/types.ts.md), [`src/ui/expense-form.ts`](../../src/ui/expense-form.ts.md), [`tests/helpers.ts`](../helpers.ts.md), `vitest`

## Usage

`npm test`
