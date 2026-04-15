import { runEvaluation } from "./runner";

const args = process.argv.slice(2);
const verbose = args.includes("--verbose");
const dialect = args.find((a) => !a.startsWith("--")) ?? "tn";

async function printReport() {
  const { results } = await runEvaluation(dialect);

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
  const totalDataset = Math.floor(total * 100 / 30);
  console.log(`Dataset\t${dialect}\t`);
  console.log(`${totalDataset} rows`);
  console.log(`\nMetric\tRaw Acc\tWeighted Acc`);
  for (const m of metrics) {
    console.log(`${m.name}\t${(m.raw * 100).toFixed(1)}%\t${(m.weighted * 100).toFixed(1)}%`);
  }
  console.log(`\nFailures\t${failures}`);
  if (!verbose && failures > 0) {
    console.log(`(use --verbose to see samples)`);
  }
}

printReport();
