# dom

Small helpers to build the interface without a framework.

Source: [`src/ui/dom.ts`](../../src/ui/dom.ts)

## el

```ts
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K]
```

Creates an element. Text children are inserted as text, never as HTML.

- Parameter `tag`: Tag name.
- Parameter `props`: Properties assigned to the element.
- Parameter `children`: Nodes or texts to append.
- Returns: The new element.

## button

```ts
export function button(text: string, onClick: () => void, props: Partial<HTMLButtonElement> = {})
```

Creates a button that does not submit forms.

- Parameter `text`: Visible label.
- Parameter `onClick`: Action on click.
- Parameter `props`: Extra properties.
- Returns: The new button.

## section

```ts
export function section(root: HTMLElement, title: string, ...children: Node[]): void
```

Appends a titled section.

- Parameter `root`: Parent element.
- Parameter `title`: Heading text.
- Parameter `children`: Content of the section.

## Example

```ts
section(root, 'Título', button('Aceptar', () => {}), el('p', {}, 'Texto'));
```
