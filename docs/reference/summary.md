# summary

Monthly filtering and totals.

Source: [`src/model/summary.ts`](../../src/model/summary.ts)

## monthExpenses

```ts
export function monthExpenses(expenses: Expense[], month: string): Expense[]
```

Selects the expenses of one month.

- Parameter `expenses`: Expenses to filter.
- Parameter `month`: Month as `YYYY-MM`.
- Returns: A new array with the matching expenses.

## summarize

```ts
export function summarize(expenses: Expense[])
```

Adds up expenses in total and by category.

- Parameter `expenses`: Expenses to add up.
- Returns: The total in cents and one entry per category, largest first.

## Example

```ts
const { total, categories } = summarize(monthExpenses(data.expenses, '2027-01'));
```
