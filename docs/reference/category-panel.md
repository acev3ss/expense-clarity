# category-panel

List of categories with creation and removal.

Source: [`src/ui/category-panel.ts`](../../src/ui/category-panel.ts)

## mountCategoryPanel

```ts
export function mountCategoryPanel(root: HTMLElement, change: Change)
```

Mounts the category panel. Only unused custom categories can be removed.

- Parameter `root`: Parent element.
- Parameter `change`: Saves additions and removals.
- Returns: A function that draws the categories.

## Example

```ts
mountCategoryPanel(root, change)(data);
```
