# Testing

```sh
npm test
```

Tests use Vitest and live in `tests/`, mirroring `src/`. `tests/helpers.ts` holds the fixtures. Files that need a page start with `// @vitest-environment happy-dom`.

## Add a test

Create `tests/<folder>/<module>.test.ts` next to the others:

```ts
import { expect, it } from 'vitest';
import { parseAmount } from '../../src/model/money';

it('reads a comma as the decimal separator', () => expect(parseAmount('1,5')).toBe(150));
```
