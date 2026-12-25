# Getting started

## Requirements

- Node.js (developed with version 26) and npm
- A modern browser

## Installation

```sh
git clone https://github.com/acev3ss/expense-clarity.git
cd expense-clarity
npm install
```

## First run

```sh
npm run dev
```

Open the address that Vite prints. The page shows GastoClaro with the current month selected, an empty list of expenses and six default categories.

## Production build

```sh
npm run build
npm run preview
```

The static site is written to `dist/` and can be served by any web server. It uses relative paths, so it also works from a subfolder.
