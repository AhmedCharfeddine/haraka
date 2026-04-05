type DatasetEntry = {
  input: string;
  expected: string[];
  frequency?: number;
};

type CachedData = {
  latinToArabic: Map<string, string[]>;
  latinToFrequency: Map<string, number>;
  arabicWords: Set<string>;
  arabicBigrams: Map<string, number>;
};

let cache: CachedData | null = null;

function parseTsvFile(content: string): DatasetEntry[] {
  const entries: DatasetEntry[] = [];

  for (const line of content.split("\n")) {
    if (!line.trim()) continue;

    const parts = line.split("\t");
    if (parts.length < 2) continue;

    const input = parts[0]?.trim();
    const expectedStr = parts[1]?.trim();

    if (!input || !expectedStr) continue;

    const frequencyStr = parts[2]?.trim();
    let frequency: number | undefined;
    if (frequencyStr) {
      const parsed = parseInt(frequencyStr, 10);
      frequency = isNaN(parsed) ? 1 : parsed;
    } else {
      frequency = 1;
    }

    const expected = expectedStr.split(",").map((e) => e.trim());

    entries.push({
      input,
      expected,
      frequency,
    });
  }

  return entries;
}

function extractBigrams(arabicWords: string[]): Map<string, number> {
  const bigramCounts = new Map<string, number>();
  for (const word of arabicWords) {
    for (let i = 0; i < word.length - 1; i++) {
      const bigram = word.slice(i, i + 2);
      bigramCounts.set(bigram, (bigramCounts.get(bigram) || 0) + 1);
    }
  }
  return bigramCounts;
}

async function loadData(): Promise<CachedData> {
  if (cache) return cache;

  const { join } = await import("path");
  const { existsSync, readFileSync } = await import("fs");

  const possiblePaths = [
    join(process.cwd(), "assets/datasets/tunisian/data.tsv"),
    join(process.cwd(), "src/engine/assets/datasets/tunisian/data.tsv"),
  ];

  let tsvPath: string | null = null;
  for (const p of possiblePaths) {
    if (existsSync(p)) {
      tsvPath = p;
      break;
    }
  }

  if (!tsvPath) {
    throw new Error("Could not find dataset at any expected path");
  }

  const content = readFileSync(tsvPath, "utf-8");
  const entries = parseTsvFile(content);

  const latinToArabic = new Map<string, string[]>();
  const latinToFrequency = new Map<string, number>();
  const arabicWords = new Set<string>();

  for (const entry of entries) {
    latinToArabic.set(entry.input, entry.expected);
    latinToFrequency.set(entry.input, entry.frequency ?? 1);
    for (const arabic of entry.expected) {
      arabicWords.add(arabic);
    }
  }

  const arabicBigrams = extractBigrams([...arabicWords]);

  cache = {
    latinToArabic,
    latinToFrequency,
    arabicWords,
    arabicBigrams,
  };

  return cache;
}

export async function getLatinToArabic(): Promise<Map<string, string[]>> {
  const data = await loadData();
  return data.latinToArabic;
}

export async function getLatinToFrequency(): Promise<Map<string, number>> {
  const data = await loadData();
  return data.latinToFrequency;
}

export async function getArabicWords(): Promise<Set<string>> {
  const data = await loadData();
  return data.arabicWords;
}

export async function getArabicBigrams(): Promise<Map<string, number>> {
  const data = await loadData();
  return data.arabicBigrams;
}
