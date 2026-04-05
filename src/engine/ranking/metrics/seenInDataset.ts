/**
 * Returns 1 if candidate exactly matches an expected Arabic output for the given input in the dataset, else 0.
 */
export function getSeenInDatasetScore(candidate: string, input: string, latinToArabicMap: Map<string, string[]>): number {
  const expectedArabic = latinToArabicMap.get(input);
  if (expectedArabic && expectedArabic.includes(candidate)) {
    return 1;
  }
  return 0;
}
