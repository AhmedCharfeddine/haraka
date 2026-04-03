function isRootLike(input: string): boolean {
  return input.length === 3;
}

function mapChar(c: string): string {
  const map: Record<string, string> = {
    k: "ك",
    t: "ت",
    b: "ب",
    d: "د",
    r: "ر",
    s: "س",
  };

  return map[c] || c;
}

export function generateFromPatterns(input: string): string[] {
  if (!isRootLike(input)) return [];

  const chars = input.split("").map(mapChar);

  if (chars.length !== 3) return [];

  const [c1, c2, c3] = chars;

  return [
    `${c1}${c2}${c3}`,        // كتب
    `${c1}${c2}ا${c3}`,       // كتاب
    `${c1}ا${c2}${c3}`,      // كاتب
  ];
}
