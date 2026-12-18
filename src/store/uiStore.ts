import { create } from 'zustand';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'info' | 'success';
}

export interface FlyToCartEvent {
  id: string;
  image: string;
  startX: number;
  startY: number;
}

interface UiState {
  miniCartOpen: boolean;
  setMiniCartOpen: (open: boolean) => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: 'info' | 'success') => void;
  dismissToast: (id: string) => void;
  cartBumpTick: number;
  bumpCart: () => void;
  flyEvents: FlyToCartEvent[];
  triggerFlyToCart: (image: string, sourceEl?: HTMLElement | null) => void;
  clearFlyEvent: (id: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  miniCartOpen: false,
  setMiniCartOpen: (open) => set({ miniCartOpen: open }),
  toasts: [],
  pushToast: (message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({ toasts: [...state.toasts, { id, message, tone }] }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 3500);
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
  cartBumpTick: 0,
  bumpCart: () => set((state) => ({ cartBumpTick: state.cartBumpTick + 1 })),
  flyEvents: [],
  triggerFlyToCart: (image, sourceEl) => {
    if (!image || !sourceEl || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = sourceEl.getBoundingClientRect();
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({
      flyEvents: [
        ...state.flyEvents,
        {
          id,
          image,
          startX: rect.left + rect.width / 2,
          startY: rect.top + rect.height / 2,
        },
      ],
    }));
  },
  clearFlyEvent: (id) =>
    set((state) => ({
      flyEvents: state.flyEvents.filter((e) => e.id !== id),
    })),
}));
