const COMMON_WORDS = ["سلام", "انا", "كتب", "كتاب"];

function scoreCandidate(input: string, candidate: string): number {
  let score = 0;

  if (COMMON_WORDS.includes(candidate)) {
    score += 10;
  }

  // length similarity
  const diff = Math.abs(input.length - candidate.length);
  score -= diff;

  return score;
}

export function rankCandidates(
  input: string,
  candidates: string[]
): string[] {
  return candidates
    .map(c => ({
      value: c,
      score: scoreCandidate(input, c),
    }))
    .sort((a, b) => b.score - a.score)
    .map(c => c.value);
}
