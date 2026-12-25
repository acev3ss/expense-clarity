// @vitest-environment happy-dom
/**
 * Tests of the category panel.
 * @module
 */

import { describe, expect, it } from 'vitest';
import { mountCategoryPanel } from '../../src/ui/category-panel';
import { byText, data, field, root, submit } from '../helpers';

describe('mountCategoryPanel', () => {
  it('adds a category and then removes it', () => {
    let state = data();
    const render = mountCategoryPanel(root(), (update) => {
      state = update(state);
      render(state);
    });
    render(state);
    expect(byText('button', 'Borrar')).toBeUndefined();
    field('category-name').value = 'Gatos';
    submit(document.querySelector('form')!);
    expect(state.categories).toContain('Gatos');
    expect(field('category-name').value).toBe('');
    byText('button', 'Borrar').click();
    expect(state.categories).not.toContain('Gatos');
  });
});
