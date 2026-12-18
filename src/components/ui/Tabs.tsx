import * as RadixTabs from '@radix-ui/react-tabs';
import { m } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { easeSmooth } from '../../lib/motion';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  items: TabItem[];
  defaultValue?: string;
  className?: string;
}

export function Tabs({ items, defaultValue, className }: TabsProps) {
  const initial = defaultValue ?? items[0]?.id ?? '';
  const [active, setActive] = useState(initial);

  if (!initial) return null;

  return (
    <RadixTabs.Root value={active} onValueChange={setActive} className={cn('w-full', className)}>
      <RadixTabs.List className="flex flex-wrap gap-1 border-b border-sz-mid/20">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <RadixTabs.Trigger
              key={item.id}
              value={item.id}
              className={cn(
                'relative min-h-11 px-4 py-2 text-sm font-semibold transition-colors hover:text-sz-mid',
                isActive ? 'text-sz-deep' : 'text-sz-navy/75',
              )}
            >
              <span>{item.label}</span>
              {isActive && (
                <m.span
                  layoutId="sz-tab-underline"
                  transition={{ duration: 0.25, ease: easeSmooth }}
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-sz-mid"
                />
              )}
            </RadixTabs.Trigger>
          );
        })}
      </RadixTabs.List>
      {items.map((item) => (
        <RadixTabs.Content
          key={item.id}
          value={item.id}
          className="mt-4 rounded-2xl bg-sz-white p-6 text-sz-navy shadow-sm ring-1 ring-sz-mid/10 focus:outline-none"
        >
          <m.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: easeSmooth }}
          >
            {item.content}
          </m.div>
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
