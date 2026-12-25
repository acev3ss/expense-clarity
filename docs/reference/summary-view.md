# summary-view

Monthly total and share of each category, drawn with meter bars.

Source: [`src/ui/summary-view.ts`](../../src/ui/summary-view.ts)

## mountSummary

```ts
export function mountSummary(root: HTMLElement)
```

Mounts the summary.

- Parameter `root`: Parent element.
- Returns: A function that draws the summary of a month.

## Example

```ts
mountSummary(root)(data, '2027-01');
```
