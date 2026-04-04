export type DatasetEntry = {
  input: string;
  expected: string[];
  frequency?: number;
};

export type Dataset = {
  name: string;
  entries: DatasetEntry[];
};

export function parseAnnotatedFile(content: string): Map<string, string[]> {
  const map = new Map<string, string[]>();

  for (const line of content.split("\n")) {
    if (!line.trim()) continue;

    const [input, arabic] = line.split("\t");
    if (!input || !arabic) continue;

    if (!map.has(input)) {
      map.set(input, []);
    }
    map.get(input)!.push(arabic);
  }

  return map;
}

export function parseFrequencyFile(content: string): Map<string, number> {
  const map = new Map<string, number>();

  for (const line of content.split("\n")) {
    if (!line.trim()) continue;

    const [input, freq] = line.split("\t");
    if (!input || !freq) continue;

    map.set(input, parseInt(freq, 10));
  }

  return map;
}

export async function loadDataset(
  datasetPath: string,
  datasetName: string
): Promise<Dataset> {
  const { join } = await import("path");
  const { readFileSync } = await import("fs");

  const annotatedPath = join(datasetPath, "annotated/batch1.txt");
  const frequencyPath = join(datasetPath, "frequency/batch1.txt");

  const annotatedContent = readFileSync(annotatedPath, "utf-8");
  const annotated = parseAnnotatedFile(annotatedContent);

  let frequencies: Map<string, number> | undefined;
  try {
    const frequencyContent = readFileSync(frequencyPath, "utf-8");
    frequencies = parseFrequencyFile(frequencyContent);
  } catch {
    // No frequency file - that's okay
  }

  const entries: DatasetEntry[] = [];

  for (const [input, expected] of annotated) {
    entries.push({
      input,
      expected,
      frequency: frequencies?.get(input),
    });
  }

  return {
    name: datasetName,
    entries,
  };
}
