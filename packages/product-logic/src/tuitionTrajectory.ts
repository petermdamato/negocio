import type { CostProjection } from './costProjection';

/** Schools available in the Tuition Trajectory v1 picker (autocomplete later). */
export const TUITION_TRAJECTORY_SCHOOLS = [
  { id: 'bu', label: 'Boston University' },
  { id: 'nyu', label: 'New York University' },
  { id: 'fsu', label: 'Florida State University' },
] as const;

export type TuitionTrajectorySchoolId = (typeof TUITION_TRAJECTORY_SCHOOLS)[number]['id'];

/** Family income bracket for net-price heuristics (mock data until IPEDS / Scorecard integration). */
export const TUITION_TRAJECTORY_INCOME_BRACKETS = [
  { id: 'prefer_all', label: 'Prefer not to say / show all' },
  { id: 'under30', label: '<$30K income' },
  { id: 'inc_30_48', label: '$30K–$48K income' },
  { id: 'inc_48_75', label: '$48K–$75K income' },
  { id: 'inc_75_110', label: '$75K–$110K income' },
  { id: 'over110', label: '>$110K income' },
] as const;

export type TuitionTrajectoryIncomeBracketId =
  (typeof TUITION_TRAJECTORY_INCOME_BRACKETS)[number]['id'];

const YEARS_ATTENDANCE = 4;

/** Approximate list-price tuition & fees per year (illustrative). */
const STICKER_TUITION: Record<TuitionTrajectorySchoolId, number> = {
  bu: 66256,
  nyu: 60814,
  fsu: 5657,
};

/** Estimated living / non-billable costs per year (illustrative). */
const LIVING_OTHER: Record<TuitionTrajectorySchoolId, number> = {
  bu: 20800,
  nyu: 22400,
  fsu: 14200,
};

/**
 * Estimated net tuition & fees (after typical grant aid) by school + bracket — mock v1 only.
 * Values are order-of-magnitude placeholders, not official net-price calculators.
 */
const NET_TUITION_FEES: Record<
  TuitionTrajectorySchoolId,
  Record<TuitionTrajectoryIncomeBracketId, number>
> = {
  bu: {
    prefer_all: 26500,
    under30: 8500,
    inc_30_48: 12500,
    inc_48_75: 19800,
    inc_75_110: 32800,
    over110: 51800,
  },
  nyu: {
    prefer_all: 28800,
    under30: 7200,
    inc_30_48: 11800,
    inc_48_75: 20500,
    inc_75_110: 35200,
    over110: 54800,
  },
  fsu: {
    prefer_all: 3200,
    under30: 400,
    inc_30_48: 900,
    inc_48_75: 1800,
    inc_75_110: 3200,
    over110: 5200,
  },
};

/**
 * Builds a {@link CostProjection} for {@link computeCostSummary} from school + income bracket.
 * Uses a fixed 4-year program length. Numbers are illustrative until real data is wired in.
 */
export function tuitionTrajectoryToCostProjection(
  schoolId: TuitionTrajectorySchoolId,
  incomeBracketId: TuitionTrajectoryIncomeBracketId,
): CostProjection {
  const sticker = STICKER_TUITION[schoolId];
  const netTuitionFees = NET_TUITION_FEES[schoolId][incomeBracketId];
  const aid = Math.max(0, sticker - netTuitionFees);
  return {
    tuitionPerYear: sticker,
    aidPerYear: aid,
    livingPerYear: LIVING_OTHER[schoolId],
    years: YEARS_ATTENDANCE,
  };
}

export const TUITION_TRAJECTORY_YEARS = YEARS_ATTENDANCE;
