import { standardizeChord } from "./standardizeChord.ts";
import { getChordRoot } from "./getChordRoot.ts";
import { ROOT_REGEX } from "./constants.ts";

export function getChordQuality(chord: string): string {
  chord = standardizeChord(chord);
  const rawRootMatch = chord.match(ROOT_REGEX);
  if (!rawRootMatch) return chord;
  const root = getChordRoot(chord);
  let quality = chord.slice(rawRootMatch[1].length);

  quality = quality.replace(/^mM7/, "mMaj7");

  if (/^m7b5/.test(quality)) return root + "m7b5";
  if (/^mMaj7/.test(quality)) return root + "mMaj7";
  if (/^°/.test(quality)) return root + "°7";

  if (/^m(?!aj)/.test(quality)) {
    const afterM = quality.slice(1);
    if (/^6\/9/.test(afterM)) return root + "m6";
    if (/^6/.test(afterM)) return root + "m6";
    if (/^(9|11|13)/.test(afterM)) return root + "m7";
    if (/^7/.test(afterM)) return root + "m7";
    return root + "m";
  }

  if (/^maj/.test(quality)) {
    const alt5 = quality.match(/(#5|b5)/)?.[1] ?? "";
    return root + "maj7" + alt5;
  }

  quality = quality.replace(/\([^)]*\)/g, "");
  if (/^6\/9/.test(quality)) return root;
  if (/^add/.test(quality)) return root;
  if (/^6/.test(quality)) return root;

  if (/^7/.test(quality)) {
    const alt5 = quality.match(/(#5|b5)/)?.[1] ?? "";
    return root + "7" + alt5;
  }

  const extMatch = quality.match(/^(?:9|11|13)(#5|b5)?/);
  if (extMatch) {
    const alt5 = extMatch[1] ?? "";
    return root + "7" + alt5;
  }

  return root + quality;
}
