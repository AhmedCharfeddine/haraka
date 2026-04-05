import { runEvaluation } from "./runner";

const datasetPath = "../assets/datasets/tunisian";

const args = process.argv.slice(2);
const verbose = args.includes("--verbose");

async function printReport() {
  const { results, dataset } = await runEvaluation(datasetPath);

  let total = results.length;
  let top1 = 0;
  let top3 = 0;
  let weightedTop1 = 0;
  let weightedTop3 = 0;
  let totalFrequency = 0;
  let failureCount = 0;

  for (const r of results) {
    if (r.correctTop1) top1++;
    if (r.correctTop3) top3++;

    const freq = r.frequency ?? 1;
    totalFrequency += freq;

    if (r.correctTop1) weightedTop1 += freq;
    if (r.correctTop3) weightedTop3 += freq;

    if (!r.correctTop3) {
      failureCount++;
      if (verbose && failureCount <= 5) {
        console.log(`FAIL: ${r.input}`);
        console.log(`  expected: ${r.expected}`);
        console.log(`  got: ${r.output}`);
      }
    }
  }

  console.log("--- SUMMARY ---");
  console.log(`Dataset: ${dataset.name}`);
  console.log(`Total entries: ${total}`);
  console.log(`Top1 Accuracy: ${(top1 / total).toFixed(2)}`);
  console.log(`Top3 Accuracy: ${(top3 / total).toFixed(2)}`);
  console.log(`Weighted Top1 Accuracy: ${(weightedTop1 / totalFrequency).toFixed(2)}`);
  console.log(`Weighted Top3 Accuracy: ${(weightedTop3 / totalFrequency).toFixed(2)}`);
  if (!verbose && failureCount > 0) {
    console.log(`Failures: ${failureCount} (use --verbose to see samples)`);
  }
}

printReport();
