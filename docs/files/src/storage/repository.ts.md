# src/storage/repository.ts

> Persistence of the data in the browser storage.

| Field | Value |
|---|---|
| Type | source |
| Language | TypeScript |
| Lines | 51 |

## Purpose

Persistence of the data in the browser storage.

## Contents

| Item | Kind | Description |
|---|---|---|
| `STORAGE_KEY` | const | Storage key of the data. |
| `DAMAGED_KEY` | const | Storage key where unusable data is set aside. |
| `load` | function | Reads the stored data. Unusable data is copied to {@link DAMAGED_KEY}. |
| `save` | function | Stores the data. |

## Dependencies

- Uses: [`src/model/data.ts`](../model/data.ts.md), [`src/model/types.ts`](../model/types.ts.md), [`src/model/validate.ts`](../model/validate.ts.md)
- Used by: [`src/app.ts`](../app.ts.md), [`tests/app.test.ts`](../../tests/app.test.ts.md), [`tests/storage/repository.test.ts`](../../tests/storage/repository.test.ts.md)

## Usage

Imported by the files listed above.

## Notes

- `load` throws: DOMException if the storage is blocked or full while copying.
- `save` throws: DOMException if the storage is full or blocked.
