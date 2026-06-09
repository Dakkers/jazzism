import { standardizeChord } from "./standardizeChord.ts";
import { ROOT_REGEX } from "./constants.ts";

function expandBracketedChord(chord: string): string[] {
  const parenStart = chord.indexOf("(");
  if (parenStart === -1) return [chord];

  let depth = 0;
  let parenEnd = -1;
  for (let i = parenStart; i < chord.length; i++) {
    if (chord[i] === "(") depth++;
    else if (chord[i] === ")") {
      depth--;
      if (depth === 0) {
        parenEnd = i;
        break;
      }
    }
  }

  if (parenEnd === -1) return [chord];

  const inside = chord.slice(parenStart + 1, parenEnd);

  // Bracket content starting with a note letter is an alternate/substitute chord
  if (ROOT_REGEX.test(inside)) {
    return [chord.slice(0, parenStart) + chord.slice(parenEnd + 1), inside];
  }

  return [chord];
}

export function parseChords(input: string): string[][] {
  const result = [];

  for (const bar of input.split("|")) {
    const chords: string[] = [];
    for (const raw of bar.trim().split(",")) {
      for (const c of expandBracketedChord(raw.trim())) {
        const standardized = standardizeChord(c);
        if (!chords.includes(standardized)) {
          chords.push(standardized);
        }
      }
    }
    result.push(chords);
  }

  return result;
}
