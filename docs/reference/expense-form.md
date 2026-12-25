# expense-form

Form to add and edit expenses.

Source: [`src/ui/expense-form.ts`](../../src/ui/expense-form.ts)

## mountExpenseForm

```ts
export function mountExpenseForm(root: HTMLElement, change: Change)
```

Mounts the expense form.

- Parameter `root`: Parent element.
- Parameter `change`: Saves the added or edited expense.
- Returns: `render` to refresh the categories and `edit` to load an expense.

## Example

```ts
const form = mountExpenseForm(root, change);
form.render(data);
form.edit(data.expenses[0]);
```
