import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { defaultViewport, fadeUp, stagger } from '../../lib/motion';

interface StaggerProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Stagger({ children, delay = 0.06, className }: StaggerProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={stagger(delay)}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <m.div variants={fadeUp} className={className}>
      {children}
    </m.div>
  );
}
