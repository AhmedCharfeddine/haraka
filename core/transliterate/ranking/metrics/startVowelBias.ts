import { VOWELS } from "../../constants/charmap";

/** 
 *  Boost correct candidates for input like "enti" or "inti"
*/
export function getVowelStartBiasScore(candidate: string, input: string): number {
  if (VOWELS.has(input[0] ?? '') && input[0] !== 'y' && candidate.startsWith('ا')) {
    return 1;
  }
  return 0;
}
