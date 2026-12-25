# Configuration

The application has no environment variables, flags or user settings. These values are fixed in the code.

| Setting | Meaning | Type | Value | Read in |
|---|---|---|---|---|
| `base` | Public base path of the build | string | `./` | `vite.config.ts` |
| `STORAGE_KEY` | `localStorage` key of the data | string | `gastoclaro` | `src/storage/repository.ts` |
| `DAMAGED_KEY` | Key where unusable data is set aside | string | `gastoclaro-damaged` | `src/storage/repository.ts` |
| `DEFAULT_CATEGORIES` | Categories that always exist | string list | Alimentación, Transporte, Vivienda, Ocio, Salud, Otros | `src/model/data.ts` |
| Currency format | Locale and currency of amounts | `Intl.NumberFormat` | `es-ES`, `EUR` | `src/model/money.ts` |
