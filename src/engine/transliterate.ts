import { normalize } from "../utils/helpers";
import { generatePhonetic } from "./phonetic";
import { generateFromPatterns } from "./patterns";
import { rankCandidates } from "./ranking";

export function transliterate(input: string, candidateNumber = 3): string[] {
  if (candidateNumber <= 0 || 10 < candidateNumber) {
    throw Error("Can't return more than 10 candidates");
  }

  const normalized = normalize(input);

  if (!normalized) return [];

  const phonetic = generatePhonetic(normalized);
  const patterns = generateFromPatterns(normalized);

  const merged = Array.from(new Set([...phonetic, ...patterns]));

  const ranked = rankCandidates(normalized, merged);

  return ranked.slice(0, candidateNumber);
}
