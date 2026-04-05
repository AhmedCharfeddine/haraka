import { normalize } from "../utils/helpers";
import { generatePhonetic, applyEndOfWordRules } from "./phonetic";
import { rankCandidates } from "./ranking/ranking";

export async function transliterate(input: string, candidateNumber = 3): Promise<string[]> {
  if (candidateNumber <= 0 || 10 < candidateNumber) {
    throw Error("Can't return more than 10 candidates");
  }

  const normalized = normalize(input);

  if (!normalized) return [];

  let candidates = generatePhonetic(normalized);
  candidates = applyEndOfWordRules(candidates);

  const ranked = await rankCandidates(normalized, candidates);

  return ranked.slice(0, candidateNumber);
}
