/**
 * File download from the browser.
 * @module
 */

import { el } from './dom';

/**
 * Downloads a text file, with a byte order mark so spreadsheets read UTF-8.
 *
 * @param name - File name.
 * @param text - File content.
 */
export function saveFile(name: string, text: string): void {
  const blob = new Blob(['\uFEFF', text], { type: 'text/csv;charset=utf-8' });
  const link = el('a', { href: URL.createObjectURL(blob), download: name });
  link.click();
  URL.revokeObjectURL(link.href);
}
