import { runEvaluation } from "./runner";

export function printReport() {
  const results = runEvaluation();

  let total = results.length;
  let top1 = 0;
  let top3 = 0;

  for (const r of results) {
    if (r.correctTop1) top1++;
    if (r.correctTop3) top3++;

    if (!r.correctTop3) {
      console.log(`FAIL: ${r.input}`);
      console.log(`  expected: ${r.expected}`);
      console.log(`  got: ${r.output}`);
    }
  }

  console.log("\n--- SUMMARY ---");
  console.log(`Top1 Accuracy: ${(top1 / total).toFixed(2)}`);
  console.log(`Top3 Accuracy: ${(top3 / total).toFixed(2)}`);
}

printReport()
