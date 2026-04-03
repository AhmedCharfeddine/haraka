import { expect, test } from "bun:test";
import { generateFromPatterns } from "../src/engine/patterns";

test("generates patterns for ktb", () => {
  const result = generateFromPatterns("ktb");

  expect(result).toEqual(
    expect.arrayContaining(["كتب", "كتاب", "كاتب"])
  );
});

test("ignores non-root input", () => {
  const result = generateFromPatterns("salam");
  expect(result.length).toBe(0);
});
