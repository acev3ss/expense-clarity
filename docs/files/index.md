# Files

One page per file of the project.

## Root

- [.gitignore](.gitignore.md): Keeps dependencies, build output and coverage out of git.
- [CHANGELOG.md](CHANGELOG.md.md): Changes of each version.
- [CLAUDE.md](CLAUDE.md.md): Briefing for Claude Code: scope, rules and definition of done of the current version.
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md.md): Contributor Covenant 2.1 code of conduct.
- [CONTRIBUTING.md](CONTRIBUTING.md.md): Contributions are welcome: bug reports, suggestions and pull requests.
- [LICENSE.md](LICENSE.md.md): MIT license of the project.
- [README.md](README.md.md): Overview of the project and how to start.
- [SECURITY.md](SECURITY.md.md): Security policy: supported versions and private reporting.
- [index.html](index.html.md): Page shell with the title, month picker, error line and app container.
- [package.json](package.json.md): npm manifest: name, version, scripts and development dependencies.
- [tsconfig.json](tsconfig.json.md): TypeScript settings: strict type check of `src` and `tests`, without output.
- [vite.config.ts](vite.config.ts.md): Vite settings with a relative public base.

## .github

- [dependabot.yml](.github/dependabot.yml.md): Asks Dependabot for weekly updates of npm packages and GitHub Actions.

## .github/workflows

- [ci.yml](.github/workflows/ci.yml.md): Continuous integration: installs, builds and tests on pushes to main and on pull requests.

## docs

- [architecture.md](docs/architecture.md.md): A static single-page app in TypeScript, without a framework or a server, built with Vite.
- [configuration.md](docs/configuration.md.md): The application has no environment variables, flags or user settings.
- [development.md](docs/development.md.md): Project layout, commands and how to contribute.
- [getting-started.md](docs/getting-started.md.md): Requirements, installation and first run.
- [index.md](docs/index.md.md): Entry page of the documentation.
- [testing.md](docs/testing.md.md): Tests use Vitest and live in `tests/`, mirroring `src/`.
- [troubleshooting.md](docs/troubleshooting.md.md): Error messages of the app and how to solve them.
- [usage.md](docs/usage.md.md): How to use the app, screen by screen.

## docs/reference

- [app.md](docs/reference/app.md.md): Reference of the `app` module.
- [backup-panel.md](docs/reference/backup-panel.md.md): Reference of the `backup-panel` module.
- [category-panel.md](docs/reference/category-panel.md.md): Reference of the `category-panel` module.
- [csv.md](docs/reference/csv.md.md): Reference of the `csv` module.
- [data.md](docs/reference/data.md.md): Reference of the `data` module.
- [dates.md](docs/reference/dates.md.md): Reference of the `dates` module.
- [dom.md](docs/reference/dom.md.md): Reference of the `dom` module.
- [download.md](docs/reference/download.md.md): Reference of the `download` module.
- [expense-form.md](docs/reference/expense-form.md.md): Reference of the `expense-form` module.
- [expense-list.md](docs/reference/expense-list.md.md): Reference of the `expense-list` module.
- [money.md](docs/reference/money.md.md): Reference of the `money` module.
- [repository.md](docs/reference/repository.md.md): Reference of the `repository` module.
- [summary-view.md](docs/reference/summary-view.md.md): Reference of the `summary-view` module.
- [summary.md](docs/reference/summary.md.md): Reference of the `summary` module.
- [types.md](docs/reference/types.md.md): Reference of the `types` module.
- [validate.md](docs/reference/validate.md.md): Reference of the `validate` module.

## src

- [app.ts](src/app.ts.md): Composes the app: mounts every panel and redraws them when data or month change.
- [main.ts](src/main.ts.md): Entry point: loads the styles and starts the app on the elements of index.html.
- [styles.css](src/styles.css.md): Global styles with light and dark color scheme.

## src/model

- [csv.ts](src/model/csv.ts.md): CSV backup format: semicolons and decimal commas, as Spanish spreadsheets expect.
- [data.ts](src/model/data.ts.md): Operations on the stored data. None of them changes its argument.
- [dates.ts](src/model/dates.ts.md): Helpers for dates written as `YYYY-MM-DD`.
- [money.ts](src/model/money.ts.md): Conversion between typed amounts, whole cents and euro text.
- [summary.ts](src/model/summary.ts.md): Monthly filtering and totals.
- [types.ts](src/model/types.ts.md): Shared types of the data model.
- [validate.ts](src/model/validate.ts.md): Validation of data read from storage, which cannot be trusted.

## src/storage

- [repository.ts](src/storage/repository.ts.md): Persistence of the data in the browser storage.

## src/ui

- [backup-panel.ts](src/ui/backup-panel.ts.md): CSV export and import.
- [category-panel.ts](src/ui/category-panel.ts.md): List of categories with creation and removal.
- [dom.ts](src/ui/dom.ts.md): Small helpers to build the interface without a framework.
- [download.ts](src/ui/download.ts.md): File download from the browser.
- [expense-form.ts](src/ui/expense-form.ts.md): Form to add and edit expenses.
- [expense-list.ts](src/ui/expense-list.ts.md): Table with the expenses of the chosen month.
- [summary-view.ts](src/ui/summary-view.ts.md): Monthly total and share of each category, drawn with meter bars.

## tests

- [app.test.ts](tests/app.test.ts.md): Tests of the app as a whole.
- [helpers.ts](tests/helpers.ts.md): Fixtures and page queries shared by the tests.
- [main.test.ts](tests/main.test.ts.md): Test of the entry point.

## tests/model

- [csv.test.ts](tests/model/csv.test.ts.md): Tests of CSV writing and reading.
- [data.test.ts](tests/model/data.test.ts.md): Tests of the data operations.
- [dates.test.ts](tests/model/dates.test.ts.md): Tests of the date helpers.
- [money.test.ts](tests/model/money.test.ts.md): Tests of amount parsing and formatting.
- [summary.test.ts](tests/model/summary.test.ts.md): Tests of monthly filtering and totals.
- [validate.test.ts](tests/model/validate.test.ts.md): Tests of the validation of stored data.

## tests/storage

- [repository.test.ts](tests/storage/repository.test.ts.md): Tests of loading and saving.

## tests/ui

- [backup-panel.test.ts](tests/ui/backup-panel.test.ts.md): Tests of CSV export and import.
- [category-panel.test.ts](tests/ui/category-panel.test.ts.md): Tests of the category panel.
- [dom.test.ts](tests/ui/dom.test.ts.md): Tests of the element helpers.
- [download.test.ts](tests/ui/download.test.ts.md): Tests of the file download.
- [expense-form.test.ts](tests/ui/expense-form.test.ts.md): Tests of the expense form.
- [expense-list.test.ts](tests/ui/expense-list.test.ts.md): Tests of the expense table.
- [summary-view.test.ts](tests/ui/summary-view.test.ts.md): Tests of the monthly summary view.
