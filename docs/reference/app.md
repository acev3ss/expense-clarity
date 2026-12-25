# app

Composes the app: mounts every panel and redraws them when data or month change.

Source: [`src/app.ts`](../../src/app.ts)

## startApp

```ts
export function startApp(main: HTMLElement, month: HTMLInputElement, error: HTMLElement): void
```

Mounts the app and draws it for the first time.

- Parameter `main`: Element that receives the panels.
- Parameter `month`: Month picker (`YYYY-MM`); it is filled with the current month when empty.
- Parameter `error`: Element where storage problems are written.

## Example

```ts
startApp(main, monthInput, errorElement);
```
