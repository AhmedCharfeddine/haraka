/**
 * Returns 1 if candidate exactly matches an expected Arabic output for the given input in the dataset, else 0.
 */
import { getExpectedArabic } from "../../../dataset/cache";

export function getSeenInDatasetScore(
  candidate: string, 
  input: string,
  dialect: string,
  useFull: boolean
): number {
  const expected = getExpectedArabic(input, dialect, useFull);
  return expected.includes(candidate) ? 1 : 0;
}
