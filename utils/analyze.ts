import { NOTES } from "./constants.ts";
import { standardizeChord } from "./standardizeChord.ts";

const ENHARMONIC_MAP: Record<string, string> = {
  C: "C",
  "C#": "Db",
  Db: "Db",
  D: "D",
  "D#": "Eb",
  Eb: "Eb",
  E: "E",
  "E#": "F",
  Fb: "E",
  F: "F",
  "F#": "Gb",
  Gb: "Gb",
  G: "G",
  "G#": "Ab",
  Ab: "Ab",
  A: "A",
  "A#": "Bb",
  Bb: "Bb",
  B: "B",
  "B#": "C",
  Cb: "B",
};

export function standardizeRoot(root: string): string {
  return ENHARMONIC_MAP[root] ?? root;
}

export function calculateRootDistance(root1: string, root2: string): number {
  const idx1 = NOTES.indexOf(root1);
  const idx2 = NOTES.indexOf(root2);
  return (idx2 - idx1 + NOTES.length) % NOTES.length;
}

const ROMAN_NUMERALS: Record<number, string> = {
  0: "I",
  1: "bII",
  2: "II",
  3: "bIII",
  4: "III",
  5: "IV",
  6: "bV",
  7: "V",
  8: "bVI",
  9: "VI",
  10: "bVII",
  11: "VII",
};

export function semitonesToRomanNumeral(semitones: number): string {
  return ROMAN_NUMERALS[semitones % 12];
}

const ALT_TENSIONS = ["b9", "9", "#9", "#11", "b13", "13"];

export function getChordExtensions(chord: string): string[] {
  const standardized = standardizeChord(chord);
  const rootMatch = standardized.match(/^([A-G][#b]?)/);
  if (!rootMatch) return [];
  const quality = standardized.slice(rootMatch[1].length);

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

export function getChordAlteredExtensions(chord: string): string[] {
  return getChordExtensions(chord).filter((e) => e.startsWith("b") || e.startsWith("#"));
}

export function getChordQuality(chord: string): string {
  const rootMatch = chord.match(/^([A-G][#b]?)/);
  if (!rootMatch) return chord;
  const root = rootMatch[1];
  let quality = chord.slice(root.length);

  // Normalize mM7 → mMaj7
  quality = quality.replace(/^mM7/, "mMaj7");

  // Half-diminished: m7b5 preserved
  if (/^m7b5/.test(quality)) return root + "m7b5";

  // Minor-major 7: mMaj7 preserved
  if (/^mMaj7/.test(quality)) return root + "mMaj7";

  // Diminished: all extensions collapse to °7
  if (/^°/.test(quality)) return root + "°7";

  // Minor chords
  if (/^m(?!aj)/.test(quality)) {
    const afterM = quality.slice(1);
    if (/^6\/9/.test(afterM)) return root + "m6";
    if (/^6/.test(afterM)) return root + "m6";
    if (/^(9|11|13)/.test(afterM)) return root + "m7";
    if (/^7/.test(afterM)) return root + "m7";
    return root + "m";
  }

  // Major 7th quality: maj9/11/13 → maj7, preserving #5/b5
  if (/^maj/.test(quality)) {
    const alt5 = quality.match(/(#5|b5)/)?.[1] ?? "";
    return root + "maj7" + alt5;
  }

  // Dominant / plain triad
  quality = quality.replace(/\([^)]*\)/g, ""); // strip parenthetical extensions
  if (/^6\/9/.test(quality)) return root;
  if (/^add/.test(quality)) return root;
  if (/^6/.test(quality)) return root;

  // Dominant 7 with alterations: keep #5/b5, strip #9/b9 etc.
  if (/^7/.test(quality)) {
    const alt5 = quality.match(/(#5|b5)/)?.[1] ?? "";
    return root + "7" + alt5;
  }

  // Extensions 9/11/13 with optional #5/b5 → dominant 7
  const extMatch = quality.match(/^(?:9|11|13)(#5|b5)?/);
  if (extMatch) {
    const alt5 = extMatch[1] ?? "";
    return root + "7" + alt5;
  }

  return root + quality;
}
