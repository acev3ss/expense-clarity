import { emptyData } from '../model/data';
import type { Data } from '../model/types';

export const STORAGE_KEY = 'gastoclaro';

export function load(storage: Storage = localStorage): Data {
  const raw = storage.getItem(STORAGE_KEY);
  if (raw === null) return emptyData();
  try {
    const data = JSON.parse(raw) as Data;
    if (Array.isArray(data.expenses) && Array.isArray(data.categories)) return data;
  } catch {}
  storage.setItem(`${STORAGE_KEY}-damaged`, raw);
  return emptyData();
}

export function save(data: Data, storage: Storage = localStorage): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(data));
}
