# tests/model/dates.test.ts

> Tests of the date helpers.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 19 |

## Purpose

Tests of the date helpers.

## Contents

| Item | Kind | Description |
|---|---|---|
| `today` | test group | Group of tests |
| `returns the local date with padding` | test | Checks that it returns the local date with padding |
| `defaults to the current date` | test | Checks that it defaults to the current date |
| `isDate` | test group | Group of tests |
| `accepts a leap day` | test | Checks that it accepts a leap day |
| `rejects "%s"` | test | Checks that it rejects "%s" |

## Dependencies

- Uses: [`src/model/dates.ts`](../../src/model/dates.ts.md), `vitest`

## Usage

`npm test`
