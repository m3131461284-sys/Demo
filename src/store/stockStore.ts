import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import productsData from '../data/products.json';
import { safeStorage } from '../lib/safeStorage';
import type { Product } from '../types';

const baseStockById = new Map<string, number>(
  (productsData as Product[]).map((p) => [p.id, p.stockQty]),
);

interface StockState {
  overrides: Record<string, number>;
  getAvailableStock: (productId: string, fallbackStock?: number) => number;
  decrement: (productId: string, qty: number) => void;
  reset: () => void;
}

export const useStockStore = create<StockState>()(
  persist(
    (set, get) => ({
      overrides: {},
      getAvailableStock: (productId: string, fallbackStock?: number) => {
        const override = get().overrides[productId];
        if (typeof override === 'number') {
          return Math.max(0, override);
        }
        if (typeof fallbackStock === 'number') {
          return Math.max(0, fallbackStock);
        }
        return Math.max(0, baseStockById.get(productId) ?? 0);
      },
      decrement: (productId: string, qty: number) => {
        if (qty <= 0) return;
        const current = get().getAvailableStock(productId);
        const next = Math.max(0, current - qty);
        set((state) => ({
          overrides: {
            ...state.overrides,
            [productId]: next,
          },
        }));
      },
      reset: () => set({ overrides: {} }),
    }),
    {
      name: 'sz_stock_v1',
      storage: createJSONStorage(() => safeStorage),
    },
  ),
);
