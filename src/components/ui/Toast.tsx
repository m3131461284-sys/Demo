import { CheckCircle2, Info, X } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';

export function ToastViewport() {
  const { toasts, dismissToast } = useUiStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-20 z-50 flex w-full max-w-sm flex-col gap-2 sm:right-6"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="pointer-events-auto flex items-center justify-between gap-3 rounded-xl bg-sz-deep px-4 py-3 text-sm font-semibold text-sz-white shadow-lg ring-1 ring-sz-sky/40"
        >
          <div className="flex items-center gap-2.5">
            {toast.tone === 'info' ? (
              <Info className="h-4 w-4 shrink-0 text-sz-sky" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-sz-sky" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-sz-white/80 hover:bg-sz-mid hover:text-sz-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
