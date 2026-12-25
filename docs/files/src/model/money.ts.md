# src/model/money.ts

> Conversion between typed amounts, whole cents and euro text.

| Field | Value |
|---|---|
| Type | source |
| Language | TypeScript |
| Lines | 36 |

## Purpose

Conversion between typed amounts, whole cents and euro text.

## Contents

| Item | Kind | Description |
|---|---|---|
| `parseAmount` | function | Reads an amount typed with a comma or a point and at most two decimals. |
| `formatAmount` | const | Formats an amount for display. |
| `amountText` | const | Writes an amount as plain text for inputs and CSV. |

## Dependencies

- Used by: [`src/model/csv.ts`](csv.ts.md), [`src/ui/expense-form.ts`](../ui/expense-form.ts.md), [`src/ui/expense-list.ts`](../ui/expense-list.ts.md), [`src/ui/summary-view.ts`](../ui/summary-view.ts.md), [`tests/model/money.test.ts`](../../tests/model/money.test.ts.md)

## Usage

Imported by the files listed above.
