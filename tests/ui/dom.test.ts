// @vitest-environment happy-dom
/**
 * Tests of the element helpers.
 * @module
 */

import { describe, expect, it, vi } from 'vitest';
import { button, el, section } from '../../src/ui/dom';
import { root } from '../helpers';

describe('el', () => {
  it('creates an element with properties and text children', () => {
    const element = el('p', { id: 'x' }, '<b>', el('i'));
    expect(element.id).toBe('x');
    expect(element.innerHTML).toBe('&lt;b&gt;<i></i>');
  });
});

describe('button', () => {
  it('runs the action on click and does not submit', () => {
    const onClick = vi.fn();
    const element = button('Ir', onClick, { hidden: true });
    element.click();
    expect([element.type, element.hidden, onClick.mock.calls.length]).toEqual(['button', true, 1]);
  });
});

describe('section', () => {
  it('appends a titled section', () => {
    const main = root();
    section(main, 'Título', el('p'));
    expect(main.innerHTML).toBe('<section><h2>Título</h2><p></p></section>');
  });
});
