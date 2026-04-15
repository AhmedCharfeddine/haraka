import { expect, test, describe } from "bun:test";
import { simpleHash, isTestWord, parseTsvFile } from "../src/dataset/loader";

describe("loader.ts - simpleHash", () => {
  test("is deterministic - same input produces same output", () => {
    const hash1 = simpleHash("salam");
    const hash2 = simpleHash("salam");
    expect(hash1).toBe(hash2);
  });

  test("returns different results for different inputs", () => {
    const hash1 = simpleHash("salam");
    const hash2 = simpleHash("hello");
    expect(hash1).not.toBe(hash2);
  });

  test("returns positive number", () => {
    const hash = simpleHash("test");
    expect(hash).toBeGreaterThan(0);
  });
});

describe("loader.ts - isTestWord", () => {
  test("classifies based on hash modulo 100", () => {
    const testWords: string[] = [];
    const trainWords: string[] = [];

    for (let i = 0; i < 100; i++) {
      const word = `word${i}`;
      if (isTestWord(word, 30)) {
        testWords.push(word);
      } else {
        trainWords.push(word);
      }
    }

    expect(testWords.length).toBeGreaterThan(0);
    expect(trainWords.length).toBeGreaterThan(0);
  });

  test("same word always returns same classification", () => {
    const word = "salam";
    const result1 = isTestWord(word, 30);
    const result2 = isTestWord(word, 30);
    expect(result1).toBe(result2);
  });
});

describe("loader.ts - parseTsvFile", () => {
  test("handles basic case", () => {
    const content = "salam\tسلام\t100\nhello\tهالو\t50";
    const entries = parseTsvFile(content);

    expect(entries).toHaveLength(2);
    expect(entries[0].input).toBe("salam");
    expect(entries[0].expected).toEqual(["سلام"]);
    expect(entries[0].frequency).toBe(100);
  });

  test("handles multiple expected values", () => {
    const content = "barcha\tبرشا,برشة\t50";
    const entries = parseTsvFile(content);

    expect(entries).toHaveLength(1);
    expect(entries[0].expected).toEqual(["برشا", "برشة"]);
  });

  test("defaults frequency to 1 when missing", () => {
    const content = "salam\tسلام";
    const entries = parseTsvFile(content);

    expect(entries).toHaveLength(1);
    expect(entries[0].frequency).toBe(1);
  });

  test("ignores empty lines", () => {
    const content = "salam\tسلام\n\nhello\tهالو\n";
    const entries = parseTsvFile(content);

    expect(entries).toHaveLength(2);
  });

  test("ignores lines with missing input or expected", () => {
    const content = "salam\tسلام\n\tmissing_input\nmissing_expected\t";
    const entries = parseTsvFile(content);

    expect(entries).toHaveLength(1);
  });
});
