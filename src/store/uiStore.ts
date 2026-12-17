import { create } from 'zustand';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'info' | 'success';
}

interface UiState {
  miniCartOpen: boolean;
  setMiniCartOpen: (open: boolean) => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: 'info' | 'success') => void;
  dismissToast: (id: string) => void;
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
}));
