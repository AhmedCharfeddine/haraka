import { getBigramFrequency } from "../../../dataset/cache";

export function getBigramScore(
  candidate: string,
  dialect: string,
  useFull: boolean
): number {
  if (candidate.length < 2) return 0;

  let totalScore = 0;

  for (let i = 0; i < candidate.length - 1; i++) {
    const bigram = candidate.slice(i, i + 2);
    totalScore += Math.log10(1 + getBigramFrequency(bigram, dialect, useFull));
  }

  return totalScore / (candidate.length - 1);
}
