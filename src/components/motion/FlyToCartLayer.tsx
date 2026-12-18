import { m } from 'motion/react';
import { useEffect, useState } from 'react';
import { easeSmooth } from '../../lib/motion';
import { useUiStore } from '../../store/uiStore';

export function FlyToCartLayer() {
  const flyEvents = useUiStore((s) => s.flyEvents);
  const clearFlyEvent = useUiStore((s) => s.clearFlyEvent);
  const [target, setTarget] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (flyEvents.length === 0) return;
    const cartBtn = document.querySelector('[data-cart-target="true"]');
    if (cartBtn) {
      const rect = cartBtn.getBoundingClientRect();
      setTarget({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    }
  }, [flyEvents]);

  if (flyEvents.length === 0 || !target) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      {flyEvents.map((ev) => (
        <m.img
          key={ev.id}
          src={ev.image}
          alt=""
          initial={{
            x: ev.startX - 24,
            y: ev.startY - 24,
            scale: 1,
            opacity: 0.95,
          }}
          animate={{
            x: [ev.startX - 24, (ev.startX + target.x) / 2 - 24, target.x - 16],
            y: [ev.startY - 24, Math.min(ev.startY, target.y) - 60, target.y - 16],
            scale: [1, 0.72, 0.25],
            opacity: [0.95, 0.9, 0.1],
          }}
          transition={{ duration: 0.5, ease: easeSmooth }}
          onAnimationComplete={() => clearFlyEvent(ev.id)}
          className="fixed top-0 left-0 h-12 w-12 rounded-xl bg-sz-white object-contain p-1 shadow-lg ring-2 ring-sz-sky"
        />
      ))}
    </div>
  );
}
