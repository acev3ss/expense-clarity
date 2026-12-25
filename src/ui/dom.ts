/**
 * Small helpers to build the interface without a framework.
 * @module
 */

/**
 * Creates an element. Text children are inserted as text, never as HTML.
 *
 * @param tag - Tag name.
 * @param props - Properties assigned to the element.
 * @param children - Nodes or texts to append.
 * @returns The new element.
 */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...children);
  return element;
}

/**
 * Creates a button that does not submit forms.
 *
 * @param text - Visible label.
 * @param onClick - Action on click.
 * @param props - Extra properties.
 * @returns The new button.
 */
export function button(text: string, onClick: () => void, props: Partial<HTMLButtonElement> = {}) {
  const element = el('button', { type: 'button', ...props }, text);
  element.addEventListener('click', onClick);
  return element;
}

/**
 * Appends a titled section.
 *
 * @param root - Parent element.
 * @param title - Heading text.
 * @param children - Content of the section.
 */
export function section(root: HTMLElement, title: string, ...children: Node[]): void {
  root.append(el('section', {}, el('h2', {}, title), ...children));
}
