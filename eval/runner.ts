import { transliterate } from "../src";
import { loadDataset, isTestWord } from "../src/dataset/loader";
import { initializeDataset } from "../src/dataset/cache";
import type { Dataset } from "../src/dataset/types";

type Result = {
  input: string;
  expected: string[];
  output: string[];
  frequency?: number;
  correctTop1: boolean;
  correctTop3: boolean;
  correctTop10: boolean;
};

export async function runEvaluation(dialect: string): Promise<{
  results: Result[];
  dataset: Dataset;
}> {

  const dataset = await loadDataset({ dialect: dialect, includeTest: true });
  const testEntries = dataset.entries.filter((e) => isTestWord(e.input));

  await initializeDataset(dialect);

  const results: Result[] = [];

  for (const entry of testEntries) {
    const output = await transliterate(entry.input, 10, { dialect: dialect, useFullDataset: false });

    const correctTop1 = entry.expected.includes(output[0]);
    const correctTop3 = output.slice(0, 3).some((o) => entry.expected.includes(o));
    const correctTop10 = output.some((o) => entry.expected.includes(o));

    results.push({
      input: entry.input,
      expected: entry.expected,
      output,
      frequency: entry.frequency,
      correctTop1,
      correctTop3,
      correctTop10,
    });
  }

  return { results, dataset };
}
