import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { safeStorage } from '../lib/safeStorage';
import type { Order } from '../types';

interface OrderState {
  orders: Record<string, Order>;
  saveOrder: (order: Order) => void;
  getOrder: (id: string) => Order | undefined;
  clear: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: {},
      saveOrder: (order: Order) => {
        set((state) => ({
          orders: {
            ...state.orders,
            [order.id]: order,
          },
        }));
      },
      getOrder: (id: string) => get().orders[id],
      clear: () => set({ orders: {} }),
    }),
    {
      name: 'sz_orders_v1',
      storage: createJSONStorage(() => safeStorage),
    },
  ),
);
