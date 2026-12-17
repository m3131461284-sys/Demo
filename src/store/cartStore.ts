import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import productsData from '../data/products.json';
import { safeStorage } from '../lib/safeStorage';
import type { CartLine, Product } from '../types';
import { useStockStore } from './stockStore';

const productsById = new Map<string, Product>(
  (productsData as Product[]).map((p) => [p.id, p]),
);

interface AddResult {
  addedQty: number;
  clamped: boolean;
}

interface CartState {
  lines: CartLine[];
  add: (productId: string, qty?: number, installationRequested?: boolean) => AddResult;
  setQty: (productId: string, qty: number) => number;
  setInstallation: (productId: string, installationRequested: boolean) => void;
  remove: (productId: string) => void;
  clampAllToStock: () => string[];
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (productId: string, qty = 1, installationRequested?: boolean) => {
        const product = productsById.get(productId);
        if (!product || product.purchaseMode === 'quote') {
          return { addedQty: 0, clamped: false };
        }
        const available = useStockStore.getState().getAvailableStock(productId, product.stockQty);
        if (available <= 0 || qty <= 0) {
          return { addedQty: 0, clamped: true };
        }

        const existing = get().lines.find((l) => l.productId === productId);
        const currentQty = existing?.qty ?? 0;
        const desiredQty = currentQty + Math.floor(qty);
        const finalQty = Math.min(available, Math.max(1, desiredQty));
        const addedQty = Math.max(0, finalQty - currentQty);
        const clamped = desiredQty > available;

        set((state) => {
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.productId === productId
                  ? {
                      ...l,
                      qty: finalQty,
                      installationRequested:
                        installationRequested !== undefined
                          ? installationRequested
                          : l.installationRequested,
                    }
                  : l,
              ),
            };
          }
          return {
            lines: [
              ...state.lines,
              {
                productId,
                qty: finalQty,
                installationRequested: Boolean(installationRequested),
              },
            ],
          };
        });

        return { addedQty, clamped };
      },
      setQty: (productId: string, qty: number) => {
        const available = useStockStore.getState().getAvailableStock(productId);
        if (qty <= 0 || available <= 0) {
          set((state) => ({
            lines: state.lines.filter((l) => l.productId !== productId),
          }));
          return 0;
        }
        const clampedQty = Math.min(available, Math.max(1, Math.floor(qty)));
        set((state) => ({
          lines: state.lines.map((l) =>
            l.productId === productId ? { ...l, qty: clampedQty } : l,
          ),
        }));
        return clampedQty;
      },
      setInstallation: (productId: string, installationRequested: boolean) => {
        set((state) => ({
          lines: state.lines.map((l) =>
            l.productId === productId ? { ...l, installationRequested } : l,
          ),
        }));
      },
      remove: (productId: string) => {
        set((state) => ({
          lines: state.lines.filter((l) => l.productId !== productId),
        }));
      },
      clampAllToStock: () => {
        const clampedIds: string[] = [];
        const getStock = useStockStore.getState().getAvailableStock;
        const nextLines: CartLine[] = [];

        for (const line of get().lines) {
          const available = getStock(line.productId);
          if (available <= 0) {
            clampedIds.push(line.productId);
            continue;
          }
          if (line.qty > available) {
            clampedIds.push(line.productId);
            nextLines.push({ ...line, qty: available });
          } else {
            nextLines.push(line);
          }
        }

        if (clampedIds.length > 0) {
          set({ lines: nextLines });
        }
        return clampedIds;
      },
      clear: () => set({ lines: [] }),
    }),
    {
      name: 'sz_cart_v1',
      storage: createJSONStorage(() => safeStorage),
    },
  ),
);

export function selectCartCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function selectCartSubtotal(
  lines: CartLine[],
  priceLookup: (productId: string) => number,
): number {
  return lines.reduce((sum, line) => sum + priceLookup(line.productId) * line.qty, 0);
}
