import { describe, expect, it } from 'vitest';
import { calculatorConfig } from '../src/data/calculator';
import {
  buildCapacityShopUrl,
  buildSurveyContactUrl,
  calculateLoad,
  formatTons,
  parseSurveyParams,
} from '../src/lib/calculateLoad';

describe('calculateLoad', () => {
  it('returns 3 Ton and 36,000 BTU/hr for default 450 sq ft home shaded', () => {
    const res = calculateLoad({ area: 450, type: 'home', exposure: 'shaded' });
    expect(res.tons).toBe(3);
    expect(res.tonsLabel).toBe('3');
    expect(res.btu).toBe(36000);
    expect(res.btuLabel).toBe('≈ 36,000 BTU/hr');
    expect(res.isOverMax).toBe(false);
    expect(res.assumptionText).toContain('1 ton per 150 sq ft for a home in shade.');
  });

  it('rounds UP to the nearest 0.5 Ton', () => {
    const res = calculateLoad({ area: 460, type: 'home', exposure: 'shaded' });
    expect(res.tons).toBe(3.5);
    expect(res.tonsLabel).toBe('3.5');
    expect(res.btu).toBe(42000);
  });

  it('clamps below min and flags values above max', () => {
    const low = calculateLoad({ area: 20, type: 'home', exposure: 'shaded' });
    expect(low.clampedArea).toBe(calculatorConfig.area.min);
    expect(low.isOverMax).toBe(false);

    const high = calculateLoad({ area: 4500, type: 'office', exposure: 'direct' });
    expect(high.clampedArea).toBe(calculatorConfig.area.max);
    expect(high.isOverMax).toBe(true);
  });

  it('uses the configured factor for every building type and exposure combination', () => {
    const types = ['home', 'office', 'shop'] as const;
    const exposures = ['shaded', 'direct'] as const;

    for (const type of types) {
      for (const exposure of exposures) {
        const factor = calculatorConfig.sqFtPerTon[type][exposure];
        const res = calculateLoad({ area: factor * 2, type, exposure });
        expect(res.sqFtPerTon).toBe(factor);
        expect(res.tons).toBe(2);
        expect(res.btu).toBe(24000);
      }
    }
  });

  it('formats tons without trailing zeros and builds Contact & Shop query URLs', () => {
    expect(formatTons(3)).toBe('3');
    expect(formatTons(3.5)).toBe('3.5');

    const input = { area: 450, type: 'home' as const, exposure: 'shaded' as const };
    const estimate = calculateLoad(input);
    const contactUrl = buildSurveyContactUrl(input, estimate);
    expect(contactUrl).toBe('/contact?subject=survey&area=450&type=home&exposure=shaded&tons=3');
    expect(buildCapacityShopUrl(estimate.tons)).toBe('/shop?capacity=3');

    const parsed = parseSurveyParams(new URLSearchParams(contactUrl.split('?')[1]));
    expect(parsed?.isSurvey).toBe(true);
    expect(parsed?.message).toBe(
      'I would like a site survey. Covered area about 450 sq ft, home, shaded. Estimated 3 Ton.',
    );
  });
});
