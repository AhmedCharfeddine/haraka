import { expect, test } from "bun:test";
import { rankCandidates } from "../src/engine/ranking/ranking";

test("boosts common words", async () => {
  const ranked = await rankCandidates("salam", ["سللللم", "سلام"]);

  expect(ranked[0]).toBe("سلام");
});
