import { MAP } from "./charmap";

function tokenize(input: string): string[] {
  const tokens: string[] = [];

  for (let i = 0; i < input.length; i++) {
    const two = input.slice(i, i + 2);

    if (MAP[two]) {
      tokens.push(two);
      i++;
    } else {
      tokens.push(input[i] ?? '');
    }
  }

  return tokens;
}

export function generatePhonetic(input: string): string[] {
  const tokens = tokenize(input);

  let results: string[] = [""];

  for (const token of tokens) {
    const options = MAP[token] || [];

    const next: string[] = [];

    for (const prefix of results) {
      for (const opt of options) {
        next.push(prefix + opt);
      }
    }

    results = next.slice(0, 10); // limit explosion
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
  }

  return Array.from(new Set(result));
}
