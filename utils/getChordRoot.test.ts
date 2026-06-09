import { describe, expect, test } from "vitest";
import { getChordRoot } from "./getChordRoot.ts";

describe("getChordRoot", () => {
  test.each([
    ["Cmin7", "C"],
    ["C-7", "C"],
    ["CMaj7", "C"],
  ])("%s → %s (non-standard alias)", (chord, expected) => {
    expect(getChordRoot(chord)).toEqual(expected);
  });

  test.each([
    ["C", "C"],
    ["Cm7", "C"],
    ["Cmaj7", "C"],
    ["C7", "C"],
    ["Db", "Db"],
    ["C#m7", "Db"],
    ["D#7", "Eb"],
    ["Ebmaj7", "Eb"],
    ["F#m7b5", "Gb"],
    ["Gbmaj7", "Gb"],
    ["G#7", "Ab"],
    ["Abm7", "Ab"],
    ["A#7", "Bb"],
    ["Bbm7", "Bb"],
    ["B#m7", "C"],
    ["Cbmaj7", "B"],
    ["Abmaj9", "Ab"],
    ["Bb11", "Bb"],
    ["G/B", "G"],
    ["C#/E#", "Db"],
  ])("%s → %s", (chord, expected) => {
    expect(getChordRoot(chord)).toEqual(expected);
  });
});
