import { m } from 'motion/react';
import { useState } from 'react';
import { company } from '../../config/company';
import { CountUp } from '../motion/CountUp';

function parseStat(raw: string): { target: number; suffix: string } {
  const digits = raw.replace(/[^\d]/g, '');
  const suffix = raw.replace(/[\d,]/g, '');
  return { target: Number(digits) || 0, suffix };
}

export function StatsStrip() {
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({});

  return (
    <section aria-label="Company reported figures" className="bg-sz-white py-10 shadow-xs">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {company.reportedStats.map((stat) => {
            const { target, suffix } = parseStat(stat.value);
            const noteVisible = Boolean(doneMap[stat.label]);
            return (
              <div
                key={stat.label}
                className="rounded-2xl border-l-4 border-sz-mid bg-sz-mist p-5"
              >
                <p className="m-0 font-display text-3xl font-extrabold text-sz-deep sm:text-4xl">
                  <CountUp
                    to={target}
                    suffix={suffix}
                    onComplete={() =>
                      setDoneMap((prev) =>
                        prev[stat.label] ? prev : { ...prev, [stat.label]: true },
                      )
                    }
                  />
                </p>
                <p className="mt-1 mb-0 text-sm font-semibold text-sz-navy">{stat.label}</p>
                <m.p
                  initial={{ opacity: 0.45 }}
                  animate={{ opacity: noteVisible ? 1 : 0.65 }}
                  transition={{ duration: 0.35 }}
                  className="mt-1 mb-0 text-xs text-sz-navy/75"
                >
                  {stat.note}
                </m.p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
