import { getBigramScore } from "./metrics/bigram";
import { getEndingBiasScore } from "./metrics/endingBias";
import { getDuplicatePenaltyScore } from "./metrics/duplicatePenalty";
import { getConsonantsPreservationScore } from "./metrics/consonantPreservation";
import { getPatternSimilarityScore } from "./metrics/patternSimilarity";
import { WEIGHTS } from "./weights";
import { getSeenInDatasetScore } from "./metrics/seenInDataset";
import { getVowelStartBiasScore } from "./metrics/startVowelBias";

function scoreCandidate(
  input: string,
  candidate: string,
  dialect: string,
  useFull: boolean
): number {
  let score = WEIGHTS.SEEN_IN_DATASET * getSeenInDatasetScore(candidate, input, dialect, useFull)
    + WEIGHTS.BIGRAM_SCORE * getBigramScore(candidate, dialect, useFull)
    + WEIGHTS.ENDING_BONUS * getEndingBiasScore(candidate)
    + WEIGHTS.DUPLICATE_PENALTY * getDuplicatePenaltyScore(candidate)
    + WEIGHTS.CONSONANT_PRESERVATION * getConsonantsPreservationScore(candidate, input)
    + WEIGHTS.PATTERN_SIMILARITY * getPatternSimilarityScore(input, candidate)
    + WEIGHTS.VOWEL_START_BONUS * getVowelStartBiasScore(candidate, input);
  return score;
}

export async function rankCandidates(
  input: string,
  candidates: string[],
  dialect: string,
  useFull: boolean
): Promise<string[]> {
  return candidates
    .map((c) => ({
      value: c,
      score: scoreCandidate(input, c, dialect, useFull),
    }))
    .sort((a, b) => b.score - a.score)
    .map((c) => c.value);
}
