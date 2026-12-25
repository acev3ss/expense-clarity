# download

File download from the browser.

Source: [`src/ui/download.ts`](../../src/ui/download.ts)

## saveFile

```ts
export function saveFile(name: string, text: string): void
```

Downloads a text file, with a byte order mark so spreadsheets read UTF-8.

- Parameter `name`: File name.
- Parameter `text`: File content.

## Example

```ts
saveFile('gastos.csv', toCsv(data.expenses));
```
