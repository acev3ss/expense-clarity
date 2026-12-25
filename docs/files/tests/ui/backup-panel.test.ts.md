# tests/ui/backup-panel.test.ts

> Tests of CSV export and import.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 59 |

## Purpose

Tests of CSV export and import.

## Contents

| Item | Kind | Description |
|---|---|---|
| `mountBackupPanel` | test group | Group of tests |
| `exports the current expenses` | test | Checks that it exports the current expenses |
| `imports a valid file` | test | Checks that it imports a valid file |
| `imports nothing from an invalid file` | test | Checks that it imports nothing from an invalid file |
| `does nothing when no file is chosen` | test | Checks that it does nothing when no file is chosen |

## Dependencies

- Uses: [`src/model/csv.ts`](../../src/model/csv.ts.md), [`src/ui/backup-panel.ts`](../../src/ui/backup-panel.ts.md), [`src/ui/download.ts`](../../src/ui/download.ts.md), [`tests/helpers.ts`](../helpers.ts.md), `vitest`

## Usage

`npm test`
