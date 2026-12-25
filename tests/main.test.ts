// @vitest-environment happy-dom
/**
 * Test of the entry point.
 * @module
 */

import { describe, expect, it, vi } from 'vitest';
import { startApp } from '../src/app';

vi.mock('../src/app', () => ({ startApp: vi.fn() }));

describe('main', () => {
  it('starts the app with the page elements', async () => {
    document.body.innerHTML = '<input id="month"><p id="error"></p><main></main>';
    await import('../src/main');
    const query = (selector: string) => document.querySelector(selector);
    expect(startApp).toHaveBeenCalledWith(query('main'), query('#month'), query('#error'));
  });
});
