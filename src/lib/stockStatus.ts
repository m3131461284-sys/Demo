import type { StockStatus } from '../types';

export const LOW_STOCK_THRESHOLD = 5;

export function stockStatus(qty: number): StockStatus {
  if (qty <= 0) return 'out_of_stock';
  if (qty <= LOW_STOCK_THRESHOLD) return 'low_stock';
  return 'in_stock';
}

export function stockLabel(qty: number): string {
  const status = stockStatus(qty);
  if (status === 'out_of_stock') return 'Out of stock';
  if (status === 'low_stock') return `Only ${qty} left`;
  return `In stock: ${qty} units`;
}
