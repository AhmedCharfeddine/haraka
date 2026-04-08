import { transliterate } from "../src";
import { loadDataset, Dataset } from "./dataset";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

type Result = {
  input: string;
  expected: string[];
  output: string[];
  frequency?: number;
  correctTop1: boolean;
  correctTop3: boolean;
  correctTop10: boolean;
};

export async function runEvaluation(datasetPath: string): Promise<{
  results: Result[];
  dataset: Dataset;
}> {

  const __dirname = dirname(fileURLToPath(import.meta.url));
  const absPath = join(__dirname, datasetPath);
  const dataset = await loadDataset(absPath, datasetPath);
  const results: Result[] = [];

  for (const entry of dataset.entries) {
    const output = await transliterate(entry.input, 10);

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
