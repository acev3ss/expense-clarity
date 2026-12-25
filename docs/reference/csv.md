# csv

CSV backup format: semicolons and decimal commas, as Spanish spreadsheets expect.

Source: [`src/model/csv.ts`](../../src/model/csv.ts)

## toCsv

```ts
export function toCsv(expenses: Expense[]): string
```

Writes expenses as CSV.

- Parameter `expenses`: Expenses to write.
- Returns: The file text, with a header line.

## fromCsv

```ts
export function fromCsv(text: string): Expense[]
```

Reads expenses from CSV. The whole file is rejected if any row is wrong.

- Parameter `text`: File text, with or without byte order mark.
- Returns: The expenses; rows without id get a new one.
- Throws: Error with a Spanish message if the header or a row is not valid, or an id is repeated.

## Example

```ts
const text = toCsv(data.expenses);
const expenses = fromCsv(text);
```
