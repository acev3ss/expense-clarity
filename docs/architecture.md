# Architecture

A static single-page app in TypeScript, without a framework or a server, built with Vite.

## Structure

| Folder | Responsibility | Depends on |
|---|---|---|
| `src/model/` | Pure rules: amounts, dates, data operations, validation, summary, CSV | Nothing else |
| `src/storage/` | Reading and writing `localStorage` | `model` |
| `src/ui/` | One panel per file, built with plain DOM | `model` |
| `src/app.ts` | Mounts the panels and connects them with storage | all of the above |
| `src/main.ts` | Entry point loaded by `index.html` | `app` |

## Main flow

```mermaid
flowchart LR
  A[Panel] -->|change update| B[app]
  B -->|load| C[(localStorage)]
  B -->|save the updated data| C
  B -->|render data and month| A
```

A panel never stores data itself. It passes a function to `change`, which reads the latest stored data, applies it, saves and redraws every panel. A `storage` event redraws the page when another tab changes the data.

## Key decisions

- **No server:** expense data stays in the browser.
- **Amounts in whole cents:** sums have no rounding errors.
- **Read before writing:** one tab does not overwrite what another saved.
- **Validate stored data:** unusable data is copied aside and reported.
- **Text only in the DOM:** user text is never interpreted as HTML.
