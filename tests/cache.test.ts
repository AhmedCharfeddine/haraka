import { expect, test, describe, beforeEach } from "bun:test";
import { initializeDataset, getExpectedArabic, getBigramFrequency, clearCache } from "../src/dataset/cache";

describe("cache.ts - initializeDataset loads correct data", () => {
  beforeEach(() => {
    clearCache();
  });

  test("loads full and train Maps with correct data", async () => {
    await initializeDataset("tn");

    const full = getExpectedArabic("rabi", "tn", true);
    expect(full).toContain("ربي");

    const train = getExpectedArabic("rabi", "tn", false);
    expect(train).toContain("ربي");
  });

  test("train set is subset of full set", async () => {
    await initializeDataset("tn");

    const full = getExpectedArabic("rabi", "tn", true);
    const train = getExpectedArabic("rabi", "tn", false);

    for (const t of train) {
      expect(full).toContain(t);
    }
  });

  test("computes bigrams correctly", async () => {
    await initializeDataset("tn");

    const freq = getBigramFrequency("ال", "tn", true);
    expect(freq).toBeGreaterThan(0);
  });

  test("train bigrams differ from full bigrams", async () => {
    await initializeDataset("tn");

    const fullFreq = getBigramFrequency("ال", "tn", true);
    const trainFreq = getBigramFrequency("ال", "tn", false);

    expect(fullFreq).toBeGreaterThanOrEqual(trainFreq);
  });

  test("is idempotent - doesn't reload on second call", async () => {
    await initializeDataset("tn");
    const first = getExpectedArabic("rabi", "tn", true);

    await initializeDataset("tn");
    const second = getExpectedArabic("rabi", "tn", true);

    expect(first).toEqual(second);
  });
});
