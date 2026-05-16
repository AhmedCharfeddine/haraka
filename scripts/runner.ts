import { transliterate } from "../core";
import { loadDataset, isTestWord } from "../core/dataset/loader";
import { initializeDataset } from "../core/dataset/cache";
import type { Dataset } from "../core/dataset/types";
import type { Result } from "./types";

export async function runEvaluation(dialect: string, numSuggestions: number = 5): Promise<{
  results: Result[];
  dataset: Dataset;
}> {

  const dataset = await loadDataset({ dialect: dialect, includeTest: true });
  const testEntries = dataset.entries.filter((e) => isTestWord(e.input));

  await initializeDataset(dialect);

  const results: Result[] = [];

  for (const entry of testEntries) {
    const output = await transliterate(entry.input, numSuggestions, { dialect: dialect, useFullDataset: false });

    let rank = 0;
    for (let i = 0; i < output.length; i++) {
      if (entry.expected.includes(output[i])) {
        rank = i + 1;
        break;
      }
    }

    results.push({
      input: entry.input,
      expected: entry.expected,
      output,
      rank,
    });
  }

  return { results, dataset };
}
