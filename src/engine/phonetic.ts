const MAP: Record<string, string[]> = {
  a: ["", "ا"],
  b: ["ب"],
  t: ["ت"],
  s: ["س"],
  l: ["ل"],
  m: ["م"],
  k: ["ك"],
  d: ["د"],
  r: ["ر"],
  n: ["ن"],
  h: ["ه"],
  w: ["و"],
  y: ["ي"],
  "3": ["ع"],
  "7": ["ح"],
  "5": ["خ"],
  sh: ["ش"],
};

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
    const options = MAP[token] || [token];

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
