# tests/model/data.test.ts

> Tests of the data operations.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 59 |

## Purpose

Tests of the data operations.

## Contents

| Item | Kind | Description |
|---|---|---|
| `emptyData` | test group | Group of tests |
| `has no expenses and a fresh list of default categories` | test | Checks that it has no expenses and a fresh list of default categories |
| `isDefaultCategory` | test group | Group of tests |
| `tells default categories from custom ones` | test | Checks that it tells default categories from custom ones |
| `saveExpenses` | test group | Group of tests |
| `adds new expenses` | test | Checks that it adds new expenses |
| `replaces the expense with the same id` | test | Checks that it replaces the expense with the same id |
| `adds unknown categories once` | test | Checks that it adds unknown categories once |
| `keeps the data unchanged without expenses` | test | Checks that it keeps the data unchanged without expenses |
| `removeExpense` | test group | Group of tests |
| `removes only the given id` | test | Checks that it removes only the given id |
| `addCategory` | test group | Group of tests |
| `trims the name` | test | Checks that it trims the name |
| `ignores "%s"` | test | Checks that it ignores "%s" |
| `removeCategory` | test group | Group of tests |
| `removes an unused custom category` | test | Checks that it removes an unused custom category |
| `keeps a category in use` | test | Checks that it keeps a category in use |
| `keeps a default category` | test | Checks that it keeps a default category |

## Dependencies

- Uses: [`src/model/data.ts`](../../src/model/data.ts.md), [`tests/helpers.ts`](../helpers.ts.md), `vitest`

## Usage

`npm test`
