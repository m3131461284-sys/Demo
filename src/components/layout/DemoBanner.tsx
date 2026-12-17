import { DEMO_MODE } from '../../config/company';

export function DemoBanner() {
  if (!DEMO_MODE) return null;

  return (
    <div
      role="region"
      aria-label="Demo site notice"
      className="bg-sz-navy text-sz-white px-4 py-1.5 text-center text-xs md:hidden"
    >
      Demo website. Prices and stock shown are sample data.
    </div>
  );
}
