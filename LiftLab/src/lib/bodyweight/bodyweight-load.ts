import { matchBodyweightExerciseByName } from './bodyweight-matching';

export type EffectiveLoadSource =
  | 'entered_weight'
  | 'bodyweight_estimate'
  | 'bodyweight_plus_extra'
  | 'bodyweight_minus_assistance';

export interface EffectiveLoadInput {
  isBodyweight: boolean;
  userBodyWeightKg?: number | null;
  bodyweightLoadFactor?: number | null;
  enteredWeightKg?: number | null;
  extraLoadKg?: number | null;
  assistanceKg?: number | null;
  exerciseName?: string;
}

export interface EffectiveLoadResult {
  effectiveLoadKg: number;
  source: EffectiveLoadSource;
  isFallback: boolean;
  missingBodyWeight: boolean;
}

export function calculateEffectiveLoad(input: EffectiveLoadInput): EffectiveLoadResult {
  const {
    isBodyweight,
    userBodyWeightKg,
    bodyweightLoadFactor,
    enteredWeightKg = 0,
    extraLoadKg = 0,
    assistanceKg = 0,
    exerciseName,
  } = input;

  if (!isBodyweight) {
    return {
      effectiveLoadKg: Math.max(0, enteredWeightKg ?? 0),
      source: 'entered_weight',
      isFallback: false,
      missingBodyWeight: false,
    };
  }

  let loadFactor = bodyweightLoadFactor ?? 0.64;

  if (!bodyweightLoadFactor && exerciseName) {
    const match = matchBodyweightExerciseByName(exerciseName);
    if (match.matched && match.loadFactor) {
      loadFactor = match.loadFactor;
    }
  }

  const hasBodyWeight = typeof userBodyWeightKg === 'number' && userBodyWeightKg > 0;
  const baseBodyweight = hasBodyWeight ? userBodyWeightKg : 0;
  const bwLoad = baseBodyweight * loadFactor;
  const extra = extraLoadKg || 0;
  const assist = assistanceKg || 0;

  let effectiveLoad = 0;
  let source: EffectiveLoadSource = 'bodyweight_estimate';

  if (extra > 0 && assist > 0) {
    effectiveLoad = bwLoad + extra - assist;
    source = 'bodyweight_plus_extra';
  } else if (extra > 0) {
    effectiveLoad = bwLoad + extra;
    source = 'bodyweight_plus_extra';
  } else if (assist > 0) {
    effectiveLoad = bwLoad - assist;
    source = 'bodyweight_minus_assistance';
  } else {
    effectiveLoad = bwLoad;
    source = 'bodyweight_estimate';
  }

  const isFallback = !hasBodyWeight && !enteredWeightKg;

  if (!hasBodyWeight && (enteredWeightKg ?? 0) > 0) {
    effectiveLoad = enteredWeightKg ?? 0;
    source = 'entered_weight';
  }

  return {
    effectiveLoadKg: Math.max(0, effectiveLoad),
    source,
    isFallback,
    missingBodyWeight: !hasBodyWeight,
  };
}
