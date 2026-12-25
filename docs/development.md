# Development

## Layout

- `src/`: application code
- `tests/`: automated tests
- `docs/`: documentation, plan and version definitions
- `index.html`: page shell

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Type check and production build |
| `npm run preview` | Serve the production build |
| `npm test` | Run the tests |

There is no linter or formatter configured. GitHub Actions runs `npm ci`, `npm run build` and `npm test` on pushes to `main` and on pull requests.

## Contributing a change

See [CONTRIBUTING.md](../CONTRIBUTING.md). Before a pull request, run `npm run build` and `npm test`.
