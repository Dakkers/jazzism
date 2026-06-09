import { standardizeChord } from "./standardizeChord.ts";
import { standardizeRoot } from "./standardizeRoot.ts";

export function getChordRoot(chord: string): string {
  const standardized = standardizeChord(chord.trim());
  const rootMatch = standardized.match(/^([A-G][#b]?)/);
  if (!rootMatch) return chord;
  return standardizeRoot(rootMatch[1]);
}
