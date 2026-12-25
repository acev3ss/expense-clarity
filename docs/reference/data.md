# data

Operations on the stored data. None of them changes its argument.

Source: [`src/model/data.ts`](../../src/model/data.ts)

## emptyData

```ts
export const emptyData = (): Data
```

Returns the data of a first visit: no expenses and the default categories.

## isDefaultCategory

```ts
export const isDefaultCategory = (name: string)
```

Tells whether a category is one of the default ones.

- Parameter `name`: Exact category name.
- Returns: `true` for a default category.

## saveExpenses

```ts
export function saveExpenses(data: Data, expenses: Expense[]): Data
```

Adds expenses, replacing those that share an id, and creates missing categories.

- Parameter `data`: Current data.
- Parameter `expenses`: Expenses to add or replace.
- Returns: The new data.

## removeExpense

```ts
export const removeExpense = (data: Data, id: string): Data
```

Removes an expense.

- Parameter `data`: Current data.
- Parameter `id`: Id of the expense; an unknown id changes nothing.
- Returns: The new data.

## addCategory

```ts
export function addCategory(data: Data, name: string): Data
```

Adds a category unless it is empty or already exists, ignoring case.

- Parameter `data`: Current data.
- Parameter `name`: Category name; surrounding spaces are removed.
- Returns: The new data, or the same object if nothing was added.

## removeCategory

```ts
export function removeCategory(data: Data, name: string): Data
```

Removes a custom category that no expense uses.

- Parameter `data`: Current data.
- Parameter `name`: Exact category name.
- Returns: The new data, or the same object if the category must stay.

## Example

```ts
const data = addCategory(emptyData(), 'Mascotas');
removeCategory(data, 'Mascotas');
```
