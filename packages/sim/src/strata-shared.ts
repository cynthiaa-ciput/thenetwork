export type HumorRegister = "dry_ironic" | "absurdist" | "warm_earnest" | "nerdy_wordplay" | "roast_banter";
export const HUMOR_REGISTERS: readonly HumorRegister[] = [
  "dry_ironic", "absurdist", "warm_earnest", "nerdy_wordplay", "roast_banter",
];

export type SpendComfortTier = "free" | "low" | "moderate" | "high" | "unconstrained";
export const SPEND_TIERS: readonly SpendComfortTier[] = [
  "free", "low", "moderate", "high", "unconstrained",
];

export interface DunbarOpenSlots {
  inner5: boolean;
  sympathy15: boolean;
  affinity50: boolean;
}

export function spendTierIndex(tier: SpendComfortTier): number {
  const idx = SPEND_TIERS.indexOf(tier);
  return idx >= 0 ? idx : 2;
}

export function extractiveGroupDrag(
  ownExtraction: number,
  maxOtherExtraction: number,
  groupSize: number,
  threshold = 0.65,
  ownCeiling = 0.45,
  penalty = 0.18,
): number {
  for (const [field, value] of [
    ["ownExtraction", ownExtraction],
    ["maxOtherExtraction", maxOtherExtraction],
    ["threshold", threshold],
    ["ownCeiling", ownCeiling],
    ["penalty", penalty],
  ] as const) {
    if (!Number.isFinite(value) || value < 0 || value > 1) {
      throw new RangeError(`extractiveGroupDrag ${field} must be a finite number between 0 and 1.`);
    }
  }
  if (!Number.isSafeInteger(groupSize) || groupSize < 0) {
    throw new RangeError("extractiveGroupDrag groupSize must be a non-negative safe integer.");
  }
  return groupSize >= 3 && maxOtherExtraction >= threshold && ownExtraction < ownCeiling ? penalty : 0;
}
