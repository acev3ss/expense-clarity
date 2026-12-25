# GastoClaro

A web app to record personal expenses and see where the money goes each month. It runs entirely in the browser. The current version is 0.1.0.

## Guides

- [Getting started](getting-started.md)
- [Usage](usage.md)
- [Configuration](configuration.md)
- [Architecture](architecture.md)
- [Testing](testing.md)
- [Development](development.md)
- [Troubleshooting](troubleshooting.md)

## Project documents

- [Project plan](PROJECT_PLAN.md)
- [Version 0.1.0](releases/v0.1.0.md)

## Reference

- [app](reference/app.md): Composes the app: mounts every panel and redraws them when data or month change.
- [csv](reference/csv.md): CSV backup format: semicolons and decimal commas, as Spanish spreadsheets expect.
- [data](reference/data.md): Operations on the stored data. None of them changes its argument.
- [dates](reference/dates.md): Helpers for dates written as `YYYY-MM-DD`.
- [money](reference/money.md): Conversion between typed amounts, whole cents and euro text.
- [summary](reference/summary.md): Monthly filtering and totals.
- [types](reference/types.md): Shared types of the data model.
- [validate](reference/validate.md): Validation of data read from storage, which cannot be trusted.
- [repository](reference/repository.md): Persistence of the data in the browser storage.
- [backup-panel](reference/backup-panel.md): CSV export and import.
- [category-panel](reference/category-panel.md): List of categories with creation and removal.
- [dom](reference/dom.md): Small helpers to build the interface without a framework.
- [download](reference/download.md): File download from the browser.
- [expense-form](reference/expense-form.md): Form to add and edit expenses.
- [expense-list](reference/expense-list.md): Table with the expenses of the chosen month.
- [summary-view](reference/summary-view.md): Monthly total and share of each category, drawn with meter bars.
