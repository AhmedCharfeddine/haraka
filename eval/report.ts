import { runEvaluation } from "./runner";

const datasetPath = "../assets/datasets/tunisian";

const args = process.argv.slice(2);
const verbose = args.includes("--verbose");

async function printReport() {
  const { results } = await runEvaluation(datasetPath);

  let total = results.length;
  let top1 = 0;
  let top3 = 0;
  let top10 = 0;
  let weightedTop1 = 0;
  let weightedTop3 = 0;
  let weightedTop10 = 0;
  let totalFrequency = 0;
  let failureCount = 0;

  for (const r of results) {
    if (r.correctTop1) top1++;
    if (r.correctTop3) top3++;
    if (r.correctTop10) top10++;

    const freq = r.frequency ?? 1;
    totalFrequency += freq;

    if (r.correctTop1) weightedTop1 += freq;
    if (r.correctTop3) weightedTop3 += freq;
    if (r.correctTop10) weightedTop10 += freq;

    if (!r.correctTop10) {
      failureCount++;
      if (verbose && failureCount <= 5) {
        console.log(`FAIL: ${r.input}`);
        console.log(`  expected: ${r.expected}`);
        console.log(`  got: ${r.output}`);
      }
    }
  }

  const metrics = [
    { name: "Top1", raw: top1 / total, weighted: weightedTop1 / totalFrequency },
    { name: "Top3", raw: top3 / total, weighted: weightedTop3 / totalFrequency },
    { name: "Top10", raw: top10 / total, weighted: weightedTop10 / totalFrequency },
  ];

  printTable(metrics, total, failureCount);
}

function printTable(metrics: { name: string; raw: number; weighted: number }[], total: number, failures: number) {
  console.log(`\nDataset: ${total} entries`);
  console.log("=============================================");
  console.log("| Metric  | Raw Acc  | Weighted Acc |");
  console.log("|---------------------------------------------|");

  for (const m of metrics) {
    console.log(`| ${m.name.padEnd(6)} | ${(m.raw * 100).toFixed(1).padStart(6)}%  | ${(m.weighted * 100).toFixed(1).padStart(6)}%     |`);
  }

  console.log("=============================================");
  if (!verbose && failures > 0) {
    console.log(`Failures: ${failures} (use --verbose to see samples)`);
  }
}

printReport();
