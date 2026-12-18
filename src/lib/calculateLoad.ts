import {
  BTU_PER_TON,
  calculatorConfig,
  sunExposureOptions,
  type BuildingType,
  type CalculatorInput,
  type SunExposure,
} from '../data/calculator';
import { whatsappLink } from './whatsappLink';

export interface LoadEstimate {
  clampedArea: number;
  isOverMax: boolean;
  sqFtPerTon: number;
  rawTons: number;
  tons: number;
  tonsLabel: string;
  btu: number;
  btuLabel: string;
  assumptionText: string;
  guidance: {
    text: string;
    categorySlug: string;
    linkLabel: string;
  };
  gaugeFraction: number;
}

export function formatTons(tons: number): string {
  return Number.isInteger(tons) ? String(tons) : tons.toFixed(1).replace(/\.0$/, '');
}

export function clampArea(area: number): { clampedArea: number; isOverMax: boolean } {
  const { min, max } = calculatorConfig.area;
  const safe = Number.isFinite(area) ? area : calculatorConfig.area.default;
  if (safe > max) {
    return { clampedArea: max, isOverMax: true };
  }
  return { clampedArea: Math.max(min, Math.round(safe)), isOverMax: false };
}

export function getContextualGuidance(area: number): LoadEstimate['guidance'] {
  const { wallMountedMax, floorStandingMax } = calculatorConfig.guidanceThresholds;
  if (area < wallMountedMax) {
    return {
      text: 'A wall-mounted system suits individual rooms and small offices.',
      categorySlug: 'wall-mounted',
      linkLabel: 'Explore wall-mounted',
    };
  }
  if (area <= floorStandingMax) {
    return {
      text: 'Floor-standing units suit showrooms, large reception areas and halls. Ceiling-mounted options are worth a look too.',
      categorySlug: 'floor-standing',
      linkLabel: 'Explore floor-standing',
    };
  }
  return {
    text: 'Multi-zone spaces often use VRF: multiple indoor units connected to one shared outdoor system.',
    categorySlug: 'vrf',
    linkLabel: 'Explore VRF',
  };
}

export function getMaxPossibleTons(): number {
  const minFactor = Math.min(
    ...Object.values(calculatorConfig.sqFtPerTon).flatMap((row) => Object.values(row)),
  );
  const raw = calculatorConfig.area.max / minFactor;
  return Math.ceil(raw / calculatorConfig.roundToNearest) * calculatorConfig.roundToNearest;
}

export function calculateLoad(input: CalculatorInput): LoadEstimate {
  const { clampedArea, isOverMax } = clampArea(input.area);
  const sqFtPerTon = calculatorConfig.sqFtPerTon[input.type][input.exposure];
  const rawTons = clampedArea / sqFtPerTon;
  const step = calculatorConfig.roundToNearest;
  const tons = Math.ceil(rawTons / step) * step;
  const btu = tons * BTU_PER_TON;
  const exposurePhrase =
    sunExposureOptions.find((opt) => opt.value === input.exposure)?.phrase ?? 'in shade';
  const btuFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const maxTons = getMaxPossibleTons();

  return {
    clampedArea,
    isOverMax,
    sqFtPerTon,
    rawTons,
    tons,
    tonsLabel: formatTons(tons),
    btu,
    btuLabel: `≈ ${btuFormatter.format(btu)} BTU/hr`,
    assumptionText: `Based on 1 ton per ${sqFtPerTon} sq ft for a ${input.type} ${exposurePhrase}. Our team confirms the exact load on site.`,
    guidance: getContextualGuidance(clampedArea),
    gaugeFraction: Math.min(1, Math.max(0.06, tons / maxTons)),
  };
}

export function buildSurveyMessage(input: CalculatorInput, estimate: LoadEstimate): string {
  const exposureLabel = input.exposure === 'direct' ? 'direct sun' : 'shaded';
  return `I would like a site survey. Covered area about ${estimate.clampedArea} sq ft, ${input.type}, ${exposureLabel}. Estimated ${estimate.tonsLabel} Ton.`;
}

export function buildSurveyContactUrl(input: CalculatorInput, estimate: LoadEstimate): string {
  const params = new URLSearchParams({
    subject: 'survey',
    area: String(estimate.clampedArea),
    type: input.type,
    exposure: input.exposure,
    tons: estimate.tonsLabel,
  });
  return `/contact?${params.toString()}`;
}

export function buildCapacityShopUrl(tons: number): string {
  return `/shop?capacity=${encodeURIComponent(formatTons(tons))}`;
}

export function buildCalculatorWhatsappUrl(input: CalculatorInput, estimate: LoadEstimate): string {
  return whatsappLink(`Hello Split Zone, ${buildSurveyMessage(input, estimate)}`);
}

export function parseSurveyParams(params: URLSearchParams): {
  isSurvey: boolean;
  message: string;
} | null {
  if (params.get('subject') !== 'survey') return null;

  const areaParam = Number(params.get('area'));
  const typeParam = params.get('type') as BuildingType | null;
  const exposureParam = params.get('exposure') as SunExposure | null;

  const validType: BuildingType =
    typeParam === 'home' || typeParam === 'office' || typeParam === 'shop' ? typeParam : 'home';
  const validExposure: SunExposure =
    exposureParam === 'shaded' || exposureParam === 'direct' ? exposureParam : 'shaded';

  const input: CalculatorInput = {
    area: Number.isFinite(areaParam) && areaParam > 0 ? areaParam : calculatorConfig.area.default,
    type: validType,
    exposure: validExposure,
  };
  const estimate = calculateLoad(input);
  return {
    isSurvey: true,
    message: buildSurveyMessage(input, estimate),
  };
}
