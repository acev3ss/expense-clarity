# tests/app.test.ts

> Tests of the app as a whole.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 82 |

## Purpose

Tests of the app as a whole.

## Contents

| Item | Kind | Description |
|---|---|---|
| `startApp` | test group | Group of tests |
| `shows the current month and saves a new expense` | test | Checks that it shows the current month and saves a new expense |
| `shows another month when chosen and recovers from an empty one` | test | Checks that it shows another month when chosen and recovers from an empty one |
| `refreshes when another tab changes the data` | test | Checks that it refreshes when another tab changes the data |
| `reports a failed save` | test | Checks that it reports a failed save |
| `reports storage that cannot be read` | test | Checks that it reports storage that cannot be read |
| `reports damaged data` | test | Checks that it reports damaged data |

## Dependencies

- Uses: [`src/app.ts`](../src/app.ts.md), [`src/model/dates.ts`](../src/model/dates.ts.md), [`src/storage/repository.ts`](../src/storage/repository.ts.md), [`tests/helpers.ts`](helpers.ts.md), `vitest`

## Usage

`npm test`
