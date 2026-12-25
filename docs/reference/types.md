# types

Shared types of the data model.

Source: [`src/model/types.ts`](../../src/model/types.ts)

## Expense

```ts
export interface Expense {
  id: string;
  date: string;
  cents: number;
  category: string;
  note: string;
}
```

One expense. `date` is `YYYY-MM-DD`, `cents` is a positive whole number of euro
cents and `category` is the name of a category.

## Data

```ts
export interface Data {
  expenses: Expense[];
  categories: string[];
}
```

Everything the app stores: the expenses and the category names.

## Change

```ts
export type Change = (update: (data: Data) => Data) => void;
```

Applies an update to the data and persists the result.

## Example

```ts
const change: Change = (update) => save(update(load()));
```
