# .github/workflows/ci.yml

> Continuous integration: installs, builds and tests on pushes to main and on pull requests.

| Field | Value |
|---|---|
| Type | configuration |
| Language | YAML |
| Lines | 29 |

## Purpose

Continuous integration: installs, builds and tests on pushes to main and on pull requests.

## Contents

| Item | Kind | Description |
|---|---|---|
| `check` | job | `npm ci`, `npm run build` and `npm test` with the current Node.js LTS |

## Usage

Run by GitHub Actions.
