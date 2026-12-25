# GastoClaro

A web app to record personal expenses and see where the money goes each month, fast and privately.

## Overview

GastoClaro runs entirely in the browser. Expense data is never sent to an external service. The interface is in Spanish and amounts are in euros.

## Features

In version 0.1.0:

- Add, edit and delete expenses with amount, date, category and note
- Predefined and custom categories
- Monthly summary by category with a chart
- CSV export and import
- Data stored in the browser, amounts kept in cents

## Getting started

You need Node.js and npm.

```sh
npm install
npm run dev
```

See [Getting started](docs/getting-started.md) and [Usage](docs/usage.md).

## Project structure

- `src/`: application code
- `tests/`: automated tests
- `docs/`: documentation, project plan and version definitions

## Development

| Command | What it does |
|---|---|
| `npm run build` | Type check and production build |
| `npm run preview` | Serve the production build |
| `npm test` | Run the tests |

## Status

Version 0.1.0 is built and not released yet. See the [changelog](CHANGELOG.md). Not included: user accounts, server and sync between devices, bank connections, income, budgets, multiple currencies and a native mobile app.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

See [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE.md](LICENSE.md).
