/**
 * Returns the number of consecutive duplicate character pairs in candidate,
 * normalized by candidate length.
 */
export function getDuplicatePenaltyScore(candidate: string): number {
  if (candidate.length < 2) return 0;

  let penalty = 0;
  for (let i = 0; i < candidate.length - 1; i++) {
    if (candidate[i] === candidate[i + 1]) {
      penalty++;
    }
  }

  return penalty / (candidate.length - 1);
}
