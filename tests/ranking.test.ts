import { expect, test } from "bun:test";
import { rankCandidates } from "../src/engine/ranking";

test("boosts common words", () => {
  const ranked = rankCandidates("salam", ["سلم", "سلام"]);

  expect(ranked[0]).toBe("سلام");
});
