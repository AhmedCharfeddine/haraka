import { generateCandidates, applyEndOfWordRules } from "./candidates/candidateGenerator";
import { rankCandidates } from "./ranking/ranking";
import { initializeDataset } from "../dataset/cache";
import { DEFAULT_DIALECT } from "./constants/constants";

export type TransliterateOptions = {
  dialect?: string;
  useFullDataset?: boolean;
};

export async function transliterate(
  input: string,
  candidateNumber = 3,
  options?: TransliterateOptions
): Promise<string[]> {
  if (candidateNumber <= 0 || 10 < candidateNumber) {
    throw Error("Can't return more than 10 candidates");
  }

  const normalized = input.toLowerCase().trim();

  if (!normalized) return [];

  const inputDialect = options?.dialect ?? DEFAULT_DIALECT;
  const useFull = options?.useFullDataset ?? true;

  await initializeDataset(inputDialect);

  let candidates = generateCandidates(normalized);
  candidates = applyEndOfWordRules(candidates);

  const ranked = await rankCandidates(normalized, candidates, inputDialect, useFull);

  return ranked.slice(0, candidateNumber);
}
