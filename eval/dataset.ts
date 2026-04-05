export type DatasetEntry = {
  input: string;
  expected: string[];
  frequency?: number;
};

export type Dataset = {
  name: string;
  entries: DatasetEntry[];
};

export function parseTsvFile(content: string): DatasetEntry[] {
  const entries: DatasetEntry[] = [];

  for (const line of content.split("\n")) {
    if (!line.trim()) continue;

    const parts = line.split("\t");
    if (parts.length < 2) continue;

    const input = parts[0].trim();
    const expectedStr = parts[1].trim();
    const frequency = parts[2] ? parseInt(parts[2].trim(), 10) : undefined;

    if (!input || !expectedStr) continue;

    const expected = expectedStr.split(",").map((e) => e.trim());

    entries.push({
      input,
      expected,
      frequency: isNaN(frequency as number) ? undefined : frequency,
    });
  }

  return entries;
}

export async function loadDataset(
  datasetPath: string,
  datasetName: string
): Promise<Dataset> {
  const { join } = await import("path");
  const { readFileSync } = await import("fs");

  const tsvPath = join(datasetPath, "data.tsv");
  const content = readFileSync(tsvPath, "utf-8");
  const entries = parseTsvFile(content);

  return {
    name: datasetName,
    entries,
  };
}