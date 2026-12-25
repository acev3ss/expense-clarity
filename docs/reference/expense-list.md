# expense-list

Table with the expenses of the chosen month.

Source: [`src/ui/expense-list.ts`](../../src/ui/expense-list.ts)

## mountExpenseList

```ts
export function mountExpenseList(root: HTMLElement, change: Change, edit: (expense: Expense) => void)
```

Mounts the expense table.

- Parameter `root`: Parent element.
- Parameter `change`: Saves a deletion.
- Parameter `edit`: Called with the expense to edit.
- Returns: A function that draws the month, newest first.

## Example

```ts
const render = mountExpenseList(root, change, form.edit);
render(data, '2027-01');
```
