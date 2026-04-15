import { expect, test } from "bun:test";
import { rankCandidates } from "../src/engine/ranking/ranking";
import { initializeDataset } from "../src/dataset/cache";

test("boosts common words", async () => {
  await initializeDataset("tn");

  const ranked = await rankCandidates("salam", ["سللللم", "سلام"], "tn", true);

  expect(ranked[0]).toBe("سلام");
});
