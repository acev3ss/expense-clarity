export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...children);
  return element;
}

export function button(text: string, onClick: () => void, props: Partial<HTMLButtonElement> = {}) {
  const element = el('button', { type: 'button', ...props }, text);
  element.addEventListener('click', onClick);
  return element;
}

export function section(root: HTMLElement, title: string, ...children: Node[]): void {
  root.append(el('section', {}, el('h2', {}, title), ...children));
}
