import { m } from 'motion/react';
import { easeSmooth } from '../../lib/motion';

interface DrawnCheckProps {
  className?: string;
}

export function DrawnCheck({ className = 'h-8 w-8 text-sz-mid' }: DrawnCheckProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <m.circle
        cx="18"
        cy="18"
        r="16"
        stroke="currentColor"
        strokeWidth="2.5"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: easeSmooth }}
      />
      <m.path
        d="M11 18.5L16 23.5L25.5 13.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, delay: 0.2, ease: easeSmooth }}
      />
    </svg>
  );
}
