// 调酒用常见单位换算表
// ml 为基准单位，所有值表示 1 unit = X ml

const CONVERSION_TABLE: Record<string, number> = {
  ml: 1,
  oz: 29.5735,
  fl_oz: 29.5735,
  cl: 10,
  tsp: 4.92892,
  tbsp: 14.7868,
  dash: 0.9,
  cup: 236.588,
  drop: 0.05,
};

const ROUNDING: Record<string, number> = {
  ml: 0,
  oz: 1,
  fl_oz: 1,
  cl: 1,
  tsp: 1,
  tbsp: 1,
  dash: 1,
  cup: 2,
  drop: 0,
};

export function convertVolume(
  value: number,
  from: string,
  to: string,
): number {
  const fromFactor = CONVERSION_TABLE[from];
  const toFactor = CONVERSION_TABLE[to];

  if (fromFactor == null) {
    throw new Error(`Unknown unit: ${from}`);
  }
  if (toFactor == null) {
    throw new Error(`Unknown unit: ${to}`);
  }

  const mlValue = value * fromFactor;
  const result = mlValue / toFactor;
  const decimals = ROUNDING[to] ?? 1;

  return Math.round(result * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

export function getAvailableUnits(): string[] {
  return Object.keys(CONVERSION_TABLE);
}

export function getUnitFactor(unit: string): number {
  const factor = CONVERSION_TABLE[unit];
  if (factor == null) {
    throw new Error(`Unknown unit: ${unit}`);
  }
  return factor;
}
