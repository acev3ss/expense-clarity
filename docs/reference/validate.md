# validate

Validation of data read from storage, which cannot be trusted.

Source: [`src/model/validate.ts`](../../src/model/validate.ts)

## isData

```ts
export function isData(value: unknown): value is Data
```

Checks that a value has the shape of the stored data.

- Parameter `value`: Parsed value of unknown shape.
- Returns: `true` if every expense and category is valid.

## Example

```ts
isData({ expenses: [], categories: [] }); // true
```
