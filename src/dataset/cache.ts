import { isTrainWord } from "./loader";
import type { DatasetEntry } from "./types";

const fullEntries: Map<string, Map<string, string[]>> = new Map();
const trainEntries: Map<string, Map<string, string[]>> = new Map();
const bigramCache: Map<string, Map<string, number>> = new Map();
const trainBigramCache: Map<string, Map<string, number>> = new Map();

function computeBigrams(entries: DatasetEntry[]): Map<string, number> {
  const bigrams = new Map<string, number>();
  for (const entry of entries) {
    for (const arabic of entry.expected) {
      for (let i = 0; i < arabic.length - 1; i++) {
        const bg = arabic.slice(i, i + 2);
        bigrams.set(bg, (bigrams.get(bg) || 0) + 1);
      }
    }
  }
  return bigrams;
}

export async function initializeDataset(dialect: string): Promise<void> {
  if (fullEntries.has(dialect)) return;

  const full = await import("./loader").then(m => m.loadDataset({ dialect, includeTest: true }));

  const fullMap = new Map<string, string[]>();
  const trainMap = new Map<string, string[]>();

  for (const entry of full.entries) {
    fullMap.set(entry.input, entry.expected);

    if (isTrainWord(entry.input)) {
      trainMap.set(entry.input, entry.expected);
    }
  }

  fullEntries.set(dialect, fullMap);
  trainEntries.set(dialect, trainMap);

  bigramCache.set(dialect, computeBigrams(full.entries));
  trainBigramCache.set(dialect, computeBigrams(
    full.entries.filter(e => isTrainWord(e.input))
  ));
}

export function getExpectedArabic(
  input: string,
  dialect: string,
  useFull: boolean
): string[] {
  if (!fullEntries.has(dialect)) {
    throw new Error(`Dataset not initialized for dialect: ${dialect}. Call initialize("${dialect}") first.`);
  }

  const lookup = useFull ? fullEntries : trainEntries;
  return lookup.get(dialect)?.get(input) ?? [];
}

export function getBigramFrequency(
  bigram: string,
  dialect: string,
  useFull: boolean
): number {
  if (!fullEntries.has(dialect)) {
    throw new Error(`Dataset not initialized for dialect: ${dialect}. Call initialize("${dialect}") first.`);
  }
  
  const cache = useFull ? bigramCache : trainBigramCache;
  return cache.get(dialect)?.get(bigram) ?? 0;
}

export function clearCache(): void {
  fullEntries.clear();
  trainEntries.clear();
  bigramCache.clear();
  trainBigramCache.clear();
}
