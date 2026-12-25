import { emptyData } from '../model/data';
import type { Data } from '../model/types';
import { isData } from '../model/validate';

export const STORAGE_KEY = 'gastoclaro';
export const DAMAGED_KEY = `${STORAGE_KEY}-damaged`;

function parse(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function load(storage: Storage = localStorage, onDamaged: () => void = () => {}): Data {
  const raw = storage.getItem(STORAGE_KEY);
  if (raw === null) return emptyData();
  const data = parse(raw);
  if (isData(data)) return data;
  storage.setItem(DAMAGED_KEY, raw);
  onDamaged();
  return emptyData();
}

export function save(data: Data, storage: Storage = localStorage): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(data));
}
