// @vitest-environment happy-dom
/**
 * Tests of the file download.
 * @module
 */

import { describe, expect, it, vi } from 'vitest';
import { saveFile } from '../../src/ui/download';

describe('saveFile', () => {
  it('downloads the text as a named file and frees the URL', async () => {
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:x');
    const revoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
      expect(this.download).toBe('a.csv');
    });
    saveFile('a.csv', 'hola');
    expect(await (create.mock.calls[0][0] as Blob).text()).toContain('hola');
    expect(click).toHaveBeenCalledOnce();
    expect(revoke).toHaveBeenCalledWith('blob:x');
    vi.restoreAllMocks();
  });
});
