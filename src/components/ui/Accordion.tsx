import { ChevronDown } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
}

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="divide-y divide-sz-mid/15 rounded-2xl bg-sz-white shadow-sm ring-1 ring-sz-mid/10">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex min-h-12 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-sz-deep hover:bg-sz-mist/60"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={cn('h-5 w-5 shrink-0 transition-transform', isOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>
            {isOpen && <div className="px-5 pb-5 text-sm text-sz-navy">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
