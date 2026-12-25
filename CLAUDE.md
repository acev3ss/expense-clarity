<!-- compendium:project:start -->
# GastoClaro

A web app to record personal expenses and see where the money goes each month, fast and privately.

## Current version: 0.1.0 (DEFINED 2026-12-25)

Goal: a first usable version to record personal expenses and see a summary of each month.

### In scope
- I1 Add, edit and delete expenses with amount, date, category and note
- I2 Predefined and custom categories
- I3 Monthly summary by category with a chart
- I4 CSV export and import
- I5 Data stored in the browser, amounts kept in cents
- I6 Automated tests and CI
- I7 Usage and development documentation

### Out of scope (do not implement)
- X1 User accounts, server and sync between devices
- X2 Bank connections
- X3 Income, budgets and multiple currencies
- X4 Native mobile app

## Stack and commands
- TypeScript, Vite and Vitest on Node.js
- Install: `npm install`
- Run: `npm run dev`
- Build and type check: `npm run build`
- Test: `npm test`

## Structure
- `src/model/`: pure rules and data types
- `src/storage/`: browser storage
- `src/ui/`: interface panels
- `tests/`: tests, mirroring `src/`
- `docs/`: documentation, project plan and version definitions

## Rules
- No server: the app runs entirely in the browser.
- Expense data is never sent to an external service.
- The interface is in Spanish and amounts are in euros.
- Track work in GitHub issues; record every scope change in an issue and get it approved before coding it.
- Release as tag v0.1.0 on the default branch, published on GitHub Releases and GitHub Pages.
- The version is frozen: anything not listed in scope needs the user's approval and a new revision with project-version.

## Definition of done
- I1 to I7 are finished.
- The build has no errors and all tests pass.
- No known bug loses data or miscalculates amounts.
- The app can be used with the keyboard.
- The documentation is enough to install and use the app from scratch.

## Ask before deciding
- Target, freeze and release dates
- Project owner, approver and budget
- GitHub repository

## Source documents
Read them when a detail is needed; they are not loaded automatically.
- Plan: docs/PROJECT_PLAN.md
- Version: docs/releases/v0.1.0.md
<!-- compendium:project:end -->
