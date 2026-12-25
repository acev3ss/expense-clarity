# src/model/types.ts

> Shared types of the data model.

| Field | Value |
|---|---|
| Type | source |
| Language | TypeScript |
| Lines | 25 |

## Purpose

Shared types of the data model.

## Contents

| Item | Kind | Description |
|---|---|---|
| `Expense` | interface | One expense. `date` is `YYYY-MM-DD`, `cents` is a positive whole number of euro cents and `category` is the name of a category. |
| `Data` | interface | Everything the app stores: the expenses and the category names. |
| `Change` | type | Applies an update to the data and persists the result. |

## Dependencies

- Used by: [`src/app.ts`](../app.ts.md), [`src/model/csv.ts`](csv.ts.md), [`src/model/data.ts`](data.ts.md), [`src/model/summary.ts`](summary.ts.md), [`src/model/validate.ts`](validate.ts.md), [`src/storage/repository.ts`](../storage/repository.ts.md), [`src/ui/backup-panel.ts`](../ui/backup-panel.ts.md), [`src/ui/category-panel.ts`](../ui/category-panel.ts.md), [`src/ui/expense-form.ts`](../ui/expense-form.ts.md), [`src/ui/expense-list.ts`](../ui/expense-list.ts.md), [`src/ui/summary-view.ts`](../ui/summary-view.ts.md), [`tests/helpers.ts`](../../tests/helpers.ts.md), [`tests/ui/expense-form.test.ts`](../../tests/ui/expense-form.test.ts.md), [`tests/ui/expense-list.test.ts`](../../tests/ui/expense-list.test.ts.md)

## Usage

Imported by the files listed above.
