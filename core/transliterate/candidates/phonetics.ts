import { MAP, ARABIC_VOWELS, VOWELS } from "../constants/charmap";

export function tokenize(input: string): string[] {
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

export function extractLatinConsonantVowelPattern(input: string): string {
  const tokens = tokenize(input);
  const pattern: string[] = [];

  for (const token of tokens) {
    const mapping = MAP[token];
    if (!mapping || mapping.length === 0 || mapping[0] === "") {
      pattern.push("V");
    } else {
      pattern.push("C");
    }
  }

  return pattern.join("");
}

export function extractArabicConsonantVowelPattern(arabic: string): string {
  const pattern: string[] = [];

  for (const char of arabic) {
    if (ARABIC_VOWELS.has(char)) {
      pattern.push("V");
    } else {
      pattern.push("C");
    }
  }

  return pattern.join("");
}

export function getArabicConsonants(input: string): string[] {
  const tokens = tokenize(input);
  const consonants: string[] = [];

  for (const token of tokens) {
    if (VOWELS.has(token)) continue;
    const mapping = MAP[token];
    if (mapping) {
      for (const arabic of mapping) {
        if (arabic) consonants.push(arabic);
      }
    }
  }

  return consonants;
}
