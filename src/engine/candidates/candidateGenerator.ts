import { MAP } from "../constants/charmap";
import { CANDIDATE_LIMIT } from "../constants/constants";
import { tokenize } from "./phonetics";

export function generateCandidates(input: string): string[] {
  const tokens = tokenize(input);

  let results: string[] = [""];

  for (var tokenIdx = 0; tokenIdx < tokens.length; tokenIdx++) {
    const options = MAP[tokens[tokenIdx] || ""] || [];

    const next: string[] = [];

    for (const prefix of results) {
      for (const opt of options) {
        next.push(prefix + opt);
      }
    }

    if (tokenIdx >= 1 && tokens[tokenIdx - 1] === tokens[tokenIdx]) {
      // Duplicate successive letters could map to a single letter
      results = results.concat(next);
    }
    else {
      results = next;
    }
    results.splice(CANDIDATE_LIMIT); // limit explosion
  }

  return Array.from(new Set(results));
}

export function applyEndOfWordRules(candidates: string[]): string[] {
  const result = [...candidates];

  for (const candidate of candidates) {
    if (candidate.endsWith("ا")) {
      result.push(candidate.slice(0, -1) + "ى");
      result.push(candidate.slice(0, -1) + "ة");
    }
    if (candidate.endsWith("اه")) {
      result.push(candidate.slice(0, -2) + "ة");
    }
    if (candidate.endsWith("و")) {
      result.push(candidate + "ا")
    }
  }

  return Array.from(new Set(result));
}
