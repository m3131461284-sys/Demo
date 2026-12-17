import * as RadixTabs from '@radix-ui/react-tabs';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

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
  const initial = defaultValue ?? items[0]?.id;
  if (!initial) return null;

  return (
    <RadixTabs.Root defaultValue={initial} className={cn('w-full', className)}>
      <RadixTabs.List className="flex flex-wrap gap-2 border-b border-sz-mid/20 pb-2">
        {items.map((item) => (
          <RadixTabs.Trigger
            key={item.id}
            value={item.id}
            className="min-h-11 rounded-xl px-4 py-2 text-sm font-semibold text-sz-navy transition-colors hover:bg-sz-mist hover:text-sz-deep data-[state=active]:bg-sz-deep data-[state=active]:text-sz-white"
          >
            {item.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {items.map((item) => (
        <RadixTabs.Content
          key={item.id}
          value={item.id}
          className="mt-4 rounded-2xl bg-sz-white p-6 text-sz-navy shadow-sm ring-1 ring-sz-mid/10 focus:outline-none"
        >
          {item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
