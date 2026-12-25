# src/model/data.ts

> Operations on the stored data. None of them changes its argument.

| Field | Value |
|---|---|
| Type | source |
| Language | TypeScript |
| Lines | 78 |

## Purpose

Operations on the stored data. None of them changes its argument.

## Contents

| Item | Kind | Description |
|---|---|---|
| `emptyData` | const | Returns the data of a first visit: no expenses and the default categories. |
| `isDefaultCategory` | const | Tells whether a category is one of the default ones. |
| `saveExpenses` | function | Adds expenses, replacing those that share an id, and creates missing categories. |
| `removeExpense` | const | Removes an expense. |
| `addCategory` | function | Adds a category unless it is empty or already exists, ignoring case. |
| `removeCategory` | function | Removes a custom category that no expense uses. |

## Dependencies

- Uses: [`src/model/types.ts`](types.ts.md)
- Used by: [`src/storage/repository.ts`](../storage/repository.ts.md), [`src/ui/backup-panel.ts`](../ui/backup-panel.ts.md), [`src/ui/category-panel.ts`](../ui/category-panel.ts.md), [`src/ui/expense-form.ts`](../ui/expense-form.ts.md), [`src/ui/expense-list.ts`](../ui/expense-list.ts.md), [`tests/model/data.test.ts`](../../tests/model/data.test.ts.md), [`tests/storage/repository.test.ts`](../../tests/storage/repository.test.ts.md)

## Usage

Imported by the files listed above.
