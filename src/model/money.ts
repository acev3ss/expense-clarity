const formatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

export function parseAmount(text: string): number | null {
  const match = /^(\d{1,9})(?:[.,](\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return cents > 0 ? cents : null;
}

export const formatAmount = (cents: number) => formatter.format(cents / 100);

export const amountText = (cents: number) => (cents / 100).toFixed(2).replace('.', ',');
