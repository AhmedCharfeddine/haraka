export function getEndingBiasScore(candidate: string): number {
  if (candidate.endsWith("ة")) return 1.0
  if (candidate.endsWith("ى")) return 0.7
  if (candidate.endsWith("وا")) return 0.4
  return 0;
}

