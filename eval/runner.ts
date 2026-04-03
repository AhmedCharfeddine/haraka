import { transliterate } from "../src";
import { DATASET } from "./dataset";

type Result = {
  input: string;
  expected: string[];
  output: string[];
  correctTop1: boolean;
  correctTop3: boolean;
};

export function runEvaluation() {
  const results: Result[] = [];

  for (const [input, expected] of Object.entries(DATASET)) {
    const output = transliterate(input);

    const correctTop1 = expected.includes(output[0]);
    const correctTop3 = output.some(o => expected.includes(o));

    results.push({
      input,
      expected,
      output,
      correctTop1,
      correctTop3,
    });
  }

  return results;
}
