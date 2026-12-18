import { m, useReducedMotion } from 'motion/react';
import { easeSmooth } from '../../lib/motion';

interface LoadGaugeProps {
  fraction: number;
}

export function LoadGauge({ fraction }: LoadGaugeProps) {
  const reducedMotion = useReducedMotion();
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(1, Math.max(0.05, fraction));
  const targetOffset = circumference * (1 - clamped);

  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      className="h-20 w-20 shrink-0 -rotate-90 sm:h-24 sm:w-24"
    >
      <circle
        cx="48"
        cy="48"
        r={radius}
        fill="none"
        stroke="var(--sz-mid)"
        strokeOpacity="0.16"
        strokeWidth="7"
      />
      <m.circle
        cx="48"
        cy="48"
        r={radius}
        fill="none"
        stroke="var(--sz-mid)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={reducedMotion ? false : { strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: targetOffset }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.5, ease: easeSmooth }}
      />
    </svg>
  );
}
