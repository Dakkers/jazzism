import { describe, expect, test } from "vitest";
import { getChordQuality } from "./getChordQuality.ts";

describe("getChordQuality", () => {
  // Non-standard aliases — these fail until getChordQuality uses standardizeChord
  test.each([
    ["Cmin7", "Cm7"],
    ["C-7", "Cm7"],
    ["CMaj7", "Cmaj7"],
    ["Cø7", "Cm7b5"],
  ])("%s → %s (non-standard alias)", (chord, expected) => {
    expect(getChordQuality(chord)).toEqual(expected);
  });

  test.each([
    ["Ab9", "Ab7"],
    ["Bb11", "Bb7"],
    ["Db13", "Db7"],
    ["Abmaj9", "Abmaj7"],
    ["Abmaj13", "Abmaj7"],
    ["Ebm7b5", "Ebm7b5"],
    ["AmM7", "AmMaj7"],
    ["Gb7(#9)", "Gb7"],
    ["D7#5#9", "D7#5"],
    ["Dadd9", "D"],
    ["Ebm9", "Ebm7"],
    ["F6", "F"],
    ["Fm6", "Fm6"],
    ["F6/9", "F"],
    ["Fm6/9", "Fm6"],
    ["G°9", "G°7"],
    ["G9#5", "G7#5"],
    ["G9b5", "G7b5"],
    ["Gmaj9#5", "Gmaj7#5"],
  ])("%s → %s", (chord, expected) => {
    expect(getChordQuality(chord)).toEqual(expected);
  });
});
