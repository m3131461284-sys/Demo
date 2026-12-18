import * as Dialog from '@radix-ui/react-dialog';
import { m } from 'motion/react';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { easeSmooth } from '../../lib/motion';

interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  side?: 'right' | 'bottom' | 'left';
  children: ReactNode;
  footer?: ReactNode;
}

export function Drawer({
  open,
  onOpenChange,
  title,
  description,
  side = 'right',
  children,
  footer,
}: DrawerProps) {
  const positionClasses = {
    right: 'inset-y-0 right-0 h-full w-full max-w-md rounded-l-2xl',
    left: 'inset-y-0 left-0 h-full w-full max-w-sm rounded-r-2xl',
    bottom: 'inset-x-0 bottom-0 max-h-[85vh] w-full rounded-t-2xl',
  }[side];

  const slideOffset = {
    right: { x: 40, y: 0 },
    left: { x: -40, y: 0 },
    bottom: { x: 0, y: 40 },
  }[side];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: easeSmooth }}
            className="fixed inset-0 z-50 bg-sz-navy/55 backdrop-blur-[1px]"
          />
        </Dialog.Overlay>
        <Dialog.Content asChild>
          <m.div
            initial={{ opacity: 0, x: slideOffset.x, y: slideOffset.y }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.28, ease: easeSmooth }}
            className={cn(
              'fixed z-50 flex flex-col bg-sz-white text-sz-navy shadow-xl focus:outline-none',
              positionClasses,
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-sz-mist px-5 py-4">
              <div>
                <Dialog.Title className="m-0 font-display text-lg text-sz-deep">
                  {title}
                </Dialog.Title>
                {description && (
                  <Dialog.Description className="mt-1 mb-0 text-xs text-sz-navy/75">
                    {description}
                  </Dialog.Description>
                )}
              </div>
              <Dialog.Close
                aria-label={`Close ${title}`}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sz-mist text-sz-deep transition-colors hover:bg-sz-mid hover:text-sz-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
            {footer && (
              <div className="border-t border-sz-mist bg-sz-mist/50 px-5 py-4">{footer}</div>
            )}
          </m.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
