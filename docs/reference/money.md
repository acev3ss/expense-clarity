# money

Conversion between typed amounts, whole cents and euro text.

Source: [`src/model/money.ts`](../../src/model/money.ts)

## parseAmount

```ts
export function parseAmount(text: string): number | null
```

Reads an amount typed with a comma or a point and at most two decimals.

- Parameter `text`: Typed amount, without thousands separators, such as `12,50`.
- Returns: The amount in cents, or `null` if it is not valid or not above zero.

## formatAmount

```ts
export const formatAmount = (cents: number)
```

Formats an amount for display.

- Parameter `cents`: Amount in cents.
- Returns: The amount as Spanish euro text, such as `12,50 €`.

## amountText

```ts
export const amountText = (cents: number)
```

Writes an amount as plain text for inputs and CSV.

- Parameter `cents`: Amount in cents.
- Returns: The amount with a comma and two decimals, such as `12,50`.

## Example

```ts
parseAmount('12,50'); // 1250
formatAmount(1250);   // '12,50 €'
amountText(5);        // '0,05'
```
