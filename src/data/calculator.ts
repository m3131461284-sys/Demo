export type BuildingType = 'home' | 'office' | 'shop';
export type SunExposure = 'shaded' | 'direct';

export const BTU_PER_TON = 12000; // standard definition of one ton of refrigeration

export const calculatorConfig = {
  area: { min: 100, max: 3000, step: 10, default: 450, unit: 'sq ft' },
  roundToNearest: 0.5, // round UP to the nearest half ton
  // sq ft covered by one ton
  sqFtPerTon: {
    home: { shaded: 150, direct: 125 }, // home + shaded = 150 is from the owner's design
    office: { shaded: 120, direct: 100 }, // TODO(owner/technical team): provisional, confirm all values except home + shaded
    shop: { shaded: 100, direct: 85 }, // TODO(owner/technical team): provisional
  } satisfies Record<BuildingType, Record<SunExposure, number>>,
  // TODO(owner/technical team): provisional area thresholds for contextual category guidance
  guidanceThresholds: {
    wallMountedMax: 400,
    floorStandingMax: 1200,
  },
} as const;

export const buildingTypeOptions: { value: BuildingType; label: string }[] = [
  { value: 'home', label: 'Home' },
  { value: 'office', label: 'Office' },
  { value: 'shop', label: 'Shop' },
];

export const sunExposureOptions: { value: SunExposure; label: string; phrase: string }[] = [
  { value: 'shaded', label: 'Shaded', phrase: 'in shade' },
  { value: 'direct', label: 'Direct sun', phrase: 'in direct sun' },
];

export interface CalculatorInput {
  area: number;
  type: BuildingType;
  exposure: SunExposure;
}

export const defaultCalculatorInput: CalculatorInput = {
  area: calculatorConfig.area.default,
  type: 'home',
  exposure: 'shaded',
};
