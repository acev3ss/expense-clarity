import { addCategory, isDefaultCategory, removeCategory } from '../model/data';
import type { Change, Data } from '../model/types';
import { el } from './dom';

export function mountCategoryPanel(root: HTMLElement, change: Change) {
  const name = el('input', { name: 'category-name', required: true, maxLength: 40 });
  const form = el('form', {}, el('label', {}, 'Nueva categoría', name), el('button', { type: 'submit' }, 'Añadir categoría'));
  const list = el('ul');
  root.append(el('section', {}, el('h2', {}, 'Categorías'), form, list));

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
          const remove = el('button', { type: 'button', ariaLabel: `Borrar la categoría ${category}` }, 'Borrar');
          remove.addEventListener('click', () => change((current) => removeCategory(current, category)));
          item.append(' ', remove);
        }
        return item;
      }),
    );
  };
}
