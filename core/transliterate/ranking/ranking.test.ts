import { expect, test } from "bun:test";
import { rankCandidates } from "./ranking";
import { initializeDataset } from "../../dataset/cache";

test("boosts common words", async () => {
  await initializeDataset("tn");

  const ranked = await rankCandidates("salam", ["سللللم", "سلام"], "tn", true);

  expect(ranked[0]).toBe("سلام");
});
