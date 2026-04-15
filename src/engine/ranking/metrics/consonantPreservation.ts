import { getArabicConsonants } from "../../candidates/phonetics";

/**
 * Returns a score (0-1) indicating what fraction of input's consonants appear in candidate.
 */
export function getConsonantsPreservationScore(candidate: string, input: string): number {
  const inputConsonants = getArabicConsonants(input);
  if (inputConsonants.length === 0) return 0;

  const candidateChars = new Set(candidate);

  let matches = 0;
  for (const consonant of inputConsonants) {
    if (candidateChars.has(consonant)) {
      matches++;
    }
  }

  return matches / inputConsonants.length;
}
