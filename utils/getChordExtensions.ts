import { standardizeChord } from "./standardizeChord.ts";
import { getChordRoot } from "./getChordRoot.ts";

const ALT_TENSIONS = ["b9", "9", "#9", "#11", "b13", "13"];

export function getChordExtensions(chord: string): string[] {
  const standardized = standardizeChord(chord);
  const root = getChordRoot(standardized);
  if (!root) return [];
  const quality = standardized.slice(root.length);

  if (quality.includes("alt")) return ALT_TENSIONS;

  const parenMatch = quality.match(/\(([^)]+)\)/);
  if (parenMatch) return parenMatch[1].split(",");

  const numMatch = quality.match(/(?:mMaj|maj|m)?(\d+)/);
  if (numMatch) {
    const num = parseInt(numMatch[1]);
    if (num === 9) return ["9"];
    if (num === 11) return ["9", "11"];
    if (num === 13) return ["9", "11", "13"];
  }

  return [];
}
