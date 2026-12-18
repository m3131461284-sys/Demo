import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';

interface CountUpProps {
  to: number;
  from?: number;
  suffix?: string;
  durationMs?: number;
  format?: (val: number) => string;
  className?: string;
  onComplete?: () => void;
}

export function CountUp({
  to,
  from = 0,
  suffix = '',
  durationMs = 950,
  format = (n) => Math.round(n).toLocaleString('en-PK'),
  className,
  onComplete,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(to);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    if (reducedMotion) {
      setDisplayValue(to);
      onComplete?.();
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(from + (to - from) * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(to);
        onComplete?.();
      }
    };

    setDisplayValue(from);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, from, to, durationMs, reducedMotion, onComplete]);

  return (
    <span ref={ref} className={cn('num', className)}>
      <span className="sr-only">
        {format(to)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {format(displayValue)}
        {suffix}
      </span>
    </span>
  );
}
