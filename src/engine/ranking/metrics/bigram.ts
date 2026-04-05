export function getBigramScore(candidate: string, bigrams: Map<string, number>): number {
  if (candidate.length < 2) return 0;

  let totalScore = 0;

  for (let i = 0; i < candidate.length - 1; i++) {
    const bigram = candidate.slice(i, i + 2);
    const frequency = bigrams.get(bigram) || 0;
    totalScore += Math.log10(1 + frequency);
  }

  return totalScore / (candidate.length - 1);
}
