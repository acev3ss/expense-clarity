# tests/helpers.ts

> Fixtures and page queries shared by the tests.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 36 |

## Purpose

Fixtures and page queries shared by the tests.

## Contents

| Item | Kind | Description |
|---|---|---|
| `expense` | const | Builds a valid expense; `over` replaces any of its fields. |
| `data` | const | Builds data with the given expenses and two categories. |
| `root` | const | Empties the page and returns a new `main` element. |
| `byText` | const | Finds the first element of a selector with exactly that text. |
| `field` | const | Finds a form control by its name. |
| `submit` | const | Sends the submit event of a form. |

## Dependencies

- Uses: [`src/model/types.ts`](../src/model/types.ts.md)
- Used by: [`tests/app.test.ts`](app.test.ts.md), [`tests/model/csv.test.ts`](model/csv.test.ts.md), [`tests/model/data.test.ts`](model/data.test.ts.md), [`tests/model/summary.test.ts`](model/summary.test.ts.md), [`tests/model/validate.test.ts`](model/validate.test.ts.md), [`tests/storage/repository.test.ts`](storage/repository.test.ts.md), [`tests/ui/backup-panel.test.ts`](ui/backup-panel.test.ts.md), [`tests/ui/category-panel.test.ts`](ui/category-panel.test.ts.md), [`tests/ui/dom.test.ts`](ui/dom.test.ts.md), [`tests/ui/expense-form.test.ts`](ui/expense-form.test.ts.md), [`tests/ui/expense-list.test.ts`](ui/expense-list.test.ts.md), [`tests/ui/summary-view.test.ts`](ui/summary-view.test.ts.md)

## Usage

Imported by the test files.
