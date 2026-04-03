import { expect, test } from "bun:test";
import { generatePhonetic } from "../src/engine/phonetic";

test("handles basic mapping", () => {
  const result = generatePhonetic("salam");
  expect(result.length).toBeGreaterThan(0);
});

test("handles digraph sh", () => {
  const result = generatePhonetic("sh");
  expect(result).toContain("ش");
});

test("limits output size", () => {
  const result = generatePhonetic("aaaaaaaa");
  expect(result.length).toBeLessThanOrEqual(10);
});
