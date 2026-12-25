# repository

Persistence of the data in the browser storage.

Source: [`src/storage/repository.ts`](../../src/storage/repository.ts)

## STORAGE_KEY

```ts
export const STORAGE_KEY = 'gastoclaro';
```

Storage key of the data.

## DAMAGED_KEY

```ts
export const DAMAGED_KEY = `${STORAGE_KEY}-damaged`;
```

Storage key where unusable data is set aside.

## load

```ts
export function load(storage: Storage = localStorage, onDamaged: () => void = () => {}): Data
```

Reads the stored data. Unusable data is copied to `DAMAGED_KEY`.

- Parameter `storage`: Storage to read from.
- Parameter `onDamaged`: Called when the stored data is unusable.
- Returns: The stored data, or empty data if there is none or it is unusable.
- Throws: DOMException if the storage is blocked or full while copying.

## save

```ts
export function save(data: Data, storage: Storage = localStorage): void
```

Stores the data.

- Parameter `data`: Data to store.
- Parameter `storage`: Storage to write to.
- Throws: DOMException if the storage is full or blocked.

## Example

```ts
const data = load(localStorage, () => console.warn('damaged'));
save(data);
```
