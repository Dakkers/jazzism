import { getChordRoot } from "./getChordRoot.ts";
import { CHORD_PARTS_REGEX, BASS_NOTE_REGEX } from "./constants.ts";

/**
 * Normalizes a chord symbol to a canonical format.
 *
 * Transformations applied:
 * - Roots: preserves A–G with optional `#`/`b`
 * - Quality aliases: `min`/`-` → `m`, `Maj`/`M` → `maj`, `aug` → `+`, `alt` → `7alt`
 * - Half-diminished: `ø` → `m7b5` (or `mNb5` when a number is present)
 * - Diminished: `º`/`0` → `°`
 * - Minor-major: `mMaj7`, `minmaj7`, `-maj7`, etc. → `mMaj7`
 * - Major 6: `Maj6`/`M6` → `6`
 * - 6/9: `69` → `6/9`
 * - Suspended: `7sus4` → `sus4`; bare `sus` → `sus4`
 * - Altered extensions: color alterations (`b9`, `#9`, `#11`, `b13`) are
 *   wrapped in brackets, e.g. `C7b9` → `C7(b9)`. Structural alterations
 *   (`b5`, `#5`) remain outside the brackets.
 * - Slash chords: whitespace around `/` is collapsed
 */
export function standardizeChord(input: string): string {
  let chord = input.replace(/\s*\/\s*/g, "/");

  const match = chord.match(CHORD_PARTS_REGEX);
  if (!match) return chord;

  const root = getChordRoot(chord);
  let rest = match[2];

  let bass = "";
  const bassMatch = rest.match(BASS_NOTE_REGEX);
  if (bassMatch) {
    bass = bassMatch[0];
    rest = rest.slice(0, -bass.length);
  }

  // Half-diminished
  if (/ø/.test(rest)) {
    return root + rest.replace(/ø(\d)?/, (_, n) => (n ? `m${n}b5` : "m7b5")) + bass;
  }

  // Diminished
  if (/[º0°]/.test(rest)) {
    return root + rest.replace(/[º0°](\d)/, "°$1") + bass;
  }

  // Minor-major: mMaj7, mM7, m/maj7, minMaj7, minmaj7, -maj7, etc.
  rest = rest.replace(/^(min|m|-)\/?[Mm]aj(\d+)/, "mMaj$2");
  rest = rest.replace(/^(min|m|-)\/?M(\d+)/, "mMaj$2");

  // Major 6: maj6, Maj6, M6 → 6
  rest = rest.replace(/^(?:[Mm]aj|M)6/, "6");

  // Minor
  rest = rest.replace(/^min/, "m");
  rest = rest.replace(/^-/, "m");

  // Augmented
  rest = rest.replace(/^(m?)aug$/, "$1+");

  // Alt
  rest = rest.replace(/^alt$/, "7alt");

  // Major
  rest = rest.replace(/^Maj/, "maj");
  rest = rest.replace(/^M(\d)/, "maj$1");

  // 6/9: 69 → 6/9
  rest = rest.replace(/^(m?)69$/, "$16/9");

  // Handle altered extensions: wrap color alterations (b9, #9, #11, b13) in parens.
  // Structural alterations (b5, #5) stay outside parens.
  // sus moves to after the chord number, before the parens.
  const altMatch = rest.match(/^(mMaj|maj|m)?(\d+)((?:[b#]\d+)*)(sus\d?)?$/);
  if (altMatch) {
    const [, qualPrefix = "", num, altsStr, sus = ""] = altMatch;
    const alts: string[] = [];
    const altRegex = /[b#]\d+/g;
    let m;
    while ((m = altRegex.exec(altsStr)) !== null) {
      alts.push(m[0]);
    }
    const structural = alts.filter((a) => /^[b#]5$/.test(a));
    const color = alts.filter((a) => !/^[b#]5$/.test(a));
    if (color.length > 0) {
      rest = `${qualPrefix}${num}${structural.join("")}${sus}(${color.join(",")})`;
    }
  }

  // 7sus4 → sus4 (plain dominant suspended fourth drops the 7)
  rest = rest.replace(/^7sus4$/, "sus4");

  // Bare sus without explicit number → add 4
  rest = rest.replace(/(\d)sus$/, "$1sus4");

  return root + rest + bass;
}
