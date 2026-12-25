# dates

Helpers for dates written as `YYYY-MM-DD`.

Source: [`src/model/dates.ts`](../../src/model/dates.ts)

## today

```ts
export function today(now = new Date()): string
```

Returns a date in local time (not UTC).

- Parameter `now`: Moment to convert; defaults to the current one.
- Returns: The date as `YYYY-MM-DD`.

## isDate

```ts
export function isDate(text: string): boolean
```

Checks that a text is a real calendar date.

- Parameter `text`: Text to check.
- Returns: `true` for an existing date written as `YYYY-MM-DD`.

## Example

```ts
today(new Date(2027, 0, 5)); // '2027-01-05'
isDate('2027-02-30');        // false
```
