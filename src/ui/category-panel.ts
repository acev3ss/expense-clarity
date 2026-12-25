/**
 * List of categories with creation and removal.
 * @module
 */

import { addCategory, isDefaultCategory, removeCategory } from '../model/data';
import type { Change, Data } from '../model/types';
import { button, el, section } from './dom';

/**
 * Mounts the category panel. Only unused custom categories can be removed.
 *
 * @param root - Parent element.
 * @param change - Saves additions and removals.
 * @returns A function that draws the categories.
 */
export function mountCategoryPanel(root: HTMLElement, change: Change) {
  const name = el('input', { name: 'category-name', required: true, maxLength: 40 });
  const form = el('form', {}, el('label', {}, 'Nueva categoría', name), el('button', { type: 'submit' }, 'Añadir categoría'));
  const list = el('ul');
  section(root, 'Categorías', form, list);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    change((data) => addCategory(data, name.value));
    name.value = '';
  });

  return (data: Data) => {
    const used = new Set(data.expenses.map((expense) => expense.category));
    list.replaceChildren(
      ...data.categories.map((category) => {
        const item = el('li', {}, category);
        if (!isDefaultCategory(category) && !used.has(category)) {
          const remove = () => change((current) => removeCategory(current, category));
          item.append(' ', button('Borrar', remove, { ariaLabel: `Borrar la categoría ${category}` }));
        }
        return item;
      }),
    );
  };
}
