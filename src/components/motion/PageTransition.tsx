import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { easeSmooth } from '../../lib/motion';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation();

  return (
    <m.div
      key={pathname}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: easeSmooth }}
    >
      {children}
    </m.div>
  );
}
