import type { ReactNode } from 'react';
import { Card } from './Card';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <Card className="py-12 text-center">
      {icon && (
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sz-mist text-sz-mid">
          {icon}
        </div>
      )}
      <h2 className="m-0 font-heading text-xl text-sz-deep">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-sz-navy/85">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </Card>
  );
}
