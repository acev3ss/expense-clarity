# tests/storage/repository.test.ts

> Tests of loading and saving.

| Field | Value |
|---|---|
| Type | test |
| Language | TypeScript |
| Lines | 31 |

## Purpose

Tests of loading and saving.

## Contents

| Item | Kind | Description |
|---|---|---|
| `load and save` | test group | Group of tests |
| `starts empty` | test | Checks that it starts empty |
| `returns what was saved` | test | Checks that it returns what was saved |
| `sets damaged data %s aside and reports it` | test | Checks that it sets damaged data %s aside and reports it |
| `works with damaged data and no listener` | test | Checks that it works with damaged data and no listener |

## Dependencies

- Uses: [`src/model/data.ts`](../../src/model/data.ts.md), [`src/storage/repository.ts`](../../src/storage/repository.ts.md), [`tests/helpers.ts`](../helpers.ts.md), `vitest`

## Usage

`npm test`
