import { extractArabicConsonantVowelPattern, extractLatinConsonantVowelPattern } from "../../candidates/phonetics";

/**
 * Returns a score (0-1) measuring how similar the candidate's C/V pattern is to the input's C/V pattern.
 */
export function getPatternSimilarityScore(input: string, candidate: string): number {
  const inputPattern = extractLatinConsonantVowelPattern(input);
  const candidatePattern = extractArabicConsonantVowelPattern(candidate);
  if (inputPattern === candidatePattern) return 1.0;
  if (inputPattern.length === 0 || candidatePattern.length === 0) return 0.0;

  const maxLen = Math.max(inputPattern.length, candidatePattern.length);
  let matches = 0;
  const minLen = Math.min(inputPattern.length, candidatePattern.length);

  for (let i = 0; i < minLen; i++) {
    if (inputPattern[i] === candidatePattern[i]) {
      matches++;
    }
  }

  return matches / maxLen;
}
