import { standardizeRoot } from "./standardizeRoot.ts";
import { ROOT_REGEX } from "./constants.ts";

export function getChordRoot(chord: string): string {
  const rootMatch = chord.trim().match(ROOT_REGEX);
  if (!rootMatch) return chord;
  return standardizeRoot(rootMatch[1]);
}
