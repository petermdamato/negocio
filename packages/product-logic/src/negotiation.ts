/**
 * Salary negotiation coaching text and preset math — shared by mobile and web.
 */

export function suggestAsk(floor: number, current: number, counter: number | null): string {
  if (!Number.isFinite(floor) || !Number.isFinite(current)) {
    return 'Enter numbers to see a suggestion.';
  }
  const safeFloor = Math.max(0, floor);
  const anchor =
    counter != null && Number.isFinite(counter) ? Math.max(current, counter) : current;
  const nudge = Math.round(anchor * 0.03);
  const target = Math.max(safeFloor, anchor + Math.max(2500, nudge));
  return `Try anchoring around $${target.toLocaleString()} and cite impact + market data. Never go below your floor ($${safeFloor.toLocaleString()}).`;
}

export function parseSalaryString(raw: string): number {
  const n = parseFloat(String(raw).replace(/,/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function parseOptionalSalaryString(raw: string): number | null {
  const t = String(raw).trim();
  if (!t) return null;
  const n = parseFloat(t.replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
}

export type NegotiationPresetId = 'bump_2k' | 'bump_5k' | 'match_bonus';

export function applyNegotiationPreset(
  ask: number,
  counter: number | null,
  preset: NegotiationPresetId,
): number {
  switch (preset) {
    case 'bump_2k':
      return Math.round(ask + 2000);
    case 'bump_5k':
      return Math.round(ask + 5000);
    case 'match_bonus':
      return Math.round((counter ?? ask) + 3000);
    default:
      return ask;
  }
}
