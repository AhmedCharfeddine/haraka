import { expect, test } from "bun:test";
import { generateCandidates } from "../src/engine/candidates/candidateGenerator";

test("handles basic mapping", () => {
  const result = generateCandidates("salam");
  expect(result.length).toBeGreaterThan(0);
});

test("handles digraph sh", () => {
  const result = generateCandidates("sh");
  expect(result).toContain("ش");
});

test("limits output size", () => {
  const result = generateCandidates("aaaaaaaa");
  expect(result.length).toBeLessThanOrEqual(500);
});
