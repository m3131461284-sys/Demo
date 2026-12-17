import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  maxWidthClass = 'max-w-lg',
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-sz-navy/60 backdrop-blur-[1px]" />
        <Dialog.Content
          className={cn(
            'fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-sz-white p-6 text-sz-navy shadow-2xl focus:outline-none',
            maxWidthClass,
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-sz-mist pb-4">
            <div>
              <Dialog.Title className="m-0 font-heading text-xl text-sz-deep">{title}</Dialog.Title>
              {description && (
                <Dialog.Description className="mt-1 mb-0 text-sm text-sz-navy/80">
                  {description}
                </Dialog.Description>
              )}
            </div>
            <Dialog.Close
              aria-label={`Close ${title}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sz-mist text-sz-deep hover:bg-sz-mid hover:text-sz-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="pt-4">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
