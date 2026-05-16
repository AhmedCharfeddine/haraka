import { DATASET_BASE_PATH, TRAIN_TEST_SPLIT_THRESHOLD } from "./constants";
import type { DatasetEntry, Dataset, LoaderOptions } from "./types";

export function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function isTestWord(word: string, threshold = TRAIN_TEST_SPLIT_THRESHOLD): boolean {
  return simpleHash(word) % 100 < threshold;
}

export function isTrainWord(word: string, threshold = TRAIN_TEST_SPLIT_THRESHOLD): boolean {
  return simpleHash(word) % 100 >= threshold;
}

export function getTestWords(words: string[], threshold = 30): string[] {
  return words.filter((w) => isTestWord(w, threshold));
}

export function getTrainWords(words: string[], threshold = 30): string[] {
  return words.filter((w) => isTrainWord(w, threshold));
}

export function parseTsvFile(content: string): DatasetEntry[] {
  const entries: DatasetEntry[] = [];

  for (const line of content.split("\n")) {
    if (!line.trim()) continue;

    const parts = line.split("\t");
    if (parts.length < 2) continue;

    const input = parts[0]?.trim();
    const expectedStr = parts[1]?.trim();

    if (!input || !expectedStr) continue;

    const frequencyStr = parts[2]?.trim();
    let frequency = 1;
    if (frequencyStr) {
      const parsed = parseInt(frequencyStr, 10);
      frequency = isNaN(parsed) ? 1 : parsed;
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

export async function loadDataset(options: LoaderOptions): Promise<Dataset> {
  const { join } = await import("path");
  const { existsSync, readdirSync, readFileSync } = await import("fs");

  const basePath = join(process.cwd(), DATASET_BASE_PATH);
  let dialects: string[] = [];

  if (options.dialect === "all") {
    if (existsSync(basePath)) {
      dialects = readdirSync(basePath).filter((dir) => {
        const dirPath = join(basePath, dir);
        return existsSync(join(dirPath, "data.tsv"));
      });
    }
  } else {
    dialects = [options.dialect];
  }

  const allEntries: DatasetEntry[] = [];

  for (const dialect of dialects) {
    const tsvPath = join(basePath, dialect, "data.tsv");

    if (!existsSync(tsvPath)) {
      console.warn(`Dataset not found: ${tsvPath}`);
      continue;
    }

    const content = readFileSync(tsvPath, "utf-8");
    const entries = parseTsvFile(content);
    allEntries.push(...entries);
  }

  let result: Dataset;
  if (!options.includeTest) {
    result = {
      dialect: options.dialect,
      entries: allEntries.filter((e) => isTrainWord(e.input)),
    };
  } else {
    result = {
      dialect: options.dialect,
      entries: allEntries,
    };
  }

  return result;
}
