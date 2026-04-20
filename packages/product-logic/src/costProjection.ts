/**
 * Pure college cost projection — shared by mobile (SQLite) and web (marketing demo).
 */
export type CostProjection = {
  tuitionPerYear: number;
  aidPerYear: number;
  livingPerYear: number;
  years: number;
};

/** Parses currency-like user input (commas allowed). */
export function parseMoneyString(raw: string): number {
  const n = parseFloat(String(raw).replace(/,/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/** Program length in whole years, minimum 1. */
export function clampProgramYears(years: number): number {
  if (!Number.isFinite(years) || years < 1) return 1;
  return Math.round(years);
}

export function computeCostSummary(input: CostProjection): {
  netPerYear: number;
  totalEstimate: number;
} {
  const years = clampProgramYears(input.years);
  const tuition = Math.max(0, input.tuitionPerYear);
  const aid = Math.max(0, input.aidPerYear);
  const living = Math.max(0, input.livingPerYear);
  const netPerYear = Math.max(0, tuition - aid) + living;
  return {
    netPerYear,
    totalEstimate: netPerYear * years,
  };
}

/** Build a persistable payload from raw form strings (mobile + web forms). */
export function costProjectionFromFormStrings(fields: {
  tuition: string;
  aid: string;
  living: string;
  years: string;
}): CostProjection {
  const yearsRaw = parseMoneyString(fields.years);
  const years = yearsRaw >= 1 ? clampProgramYears(yearsRaw) : 4;
  return {
    tuitionPerYear: parseMoneyString(fields.tuition),
    aidPerYear: parseMoneyString(fields.aid),
    livingPerYear: parseMoneyString(fields.living),
    years,
  };
}
