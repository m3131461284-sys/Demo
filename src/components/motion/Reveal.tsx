import { m, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';
import { defaultViewport, fadeUp } from '../../lib/motion';

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
}

export function Reveal({ children, delay = 0, className, ...props }: RevealProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
}
