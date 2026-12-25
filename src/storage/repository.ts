/**
 * Persistence of the data in the browser storage.
 * @module
 */

import { emptyData } from '../model/data';
import type { Data } from '../model/types';
import { isData } from '../model/validate';

/** Storage key of the data. */
export const STORAGE_KEY = 'gastoclaro';
/** Storage key where unusable data is set aside. */
export const DAMAGED_KEY = `${STORAGE_KEY}-damaged`;

/** Parses JSON, returning `null` instead of throwing. */
function parse(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Reads the stored data. Unusable data is copied to {@link DAMAGED_KEY}.
 *
 * @param storage - Storage to read from.
 * @param onDamaged - Called when the stored data is unusable.
 * @returns The stored data, or empty data if there is none or it is unusable.
 * @throws DOMException if the storage is blocked or full while copying.
 */
export function load(storage: Storage = localStorage, onDamaged: () => void = () => {}): Data {
  const raw = storage.getItem(STORAGE_KEY);
  if (raw === null) return emptyData();
  const data = parse(raw);
  if (isData(data)) return data;
  storage.setItem(DAMAGED_KEY, raw);
  onDamaged();
  return emptyData();
}

/**
 * Stores the data.
 *
 * @param data - Data to store.
 * @param storage - Storage to write to.
 * @throws DOMException if the storage is full or blocked.
 */
export function save(data: Data, storage: Storage = localStorage): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(data));
}
