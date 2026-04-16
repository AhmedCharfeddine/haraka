import { MAX_ERRORS_TO_PRINT, NUM_SUGGESTIONS } from "./constants";
import { runEvaluation } from "./runner";

const args = process.argv.slice(2);
const verbose = args.includes("--verbose");
const dialect = args.find((a) => !a.startsWith("--")) ?? "tn";

async function printReport() {
  const { results } = await runEvaluation(dialect, NUM_SUGGESTIONS);

  let total = results.length;
  let correctGuessesCount = 0;
  let mrr = 0;
  let printedErrorsCount = 0;

  for (const r of results) {
    if (r.rank > 0) {
      if (r.rank === 1) {
        correctGuessesCount++;
      }
      mrr += 1 / r.rank;
    }
    if (r.rank === 0 || r.rank > 3) {
      if (verbose && printedErrorsCount < MAX_ERRORS_TO_PRINT) {
        printedErrorsCount += 1;
        console.log(`FAIL ${r.input}`);
        console.log(`\t expected: ${r.expected}`);
        console.log(`\t got: ${r.output}`);
      }
    }
  }

  const metrics = [
    { name: "Top1", value: correctGuessesCount / total },
    { name: "MRR", value: mrr / total },
  ];

  printTable(metrics, total);
}

function printTable(metrics: { name: string; value: number }[], total: number) {
  console.log(`Dataset\t${dialect}\t`);
  console.log(`${total} test rows`);
  console.log(`\nMetric\tAccuracy`);
  for (const m of metrics) {
    console.log(`${m.name}\t${(m.value * 100).toFixed(1)}%`);
  }
}

printReport();
