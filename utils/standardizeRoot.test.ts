import { describe, expect, test } from "vitest";
import { standardizeRoot } from "./standardizeRoot.ts";

describe("standardizeRoot", () => {
  test.each([
    ["C", "C"],
    ["C#", "Db"],
    ["Db", "Db"],
    ["D", "D"],
    ["D#", "Eb"],
    ["Eb", "Eb"],
    ["E", "E"],
    ["E#", "F"],
    ["Fb", "E"],
    ["F", "F"],
    ["F#", "Gb"],
    ["Gb", "Gb"],
    ["G", "G"],
    ["G#", "Ab"],
    ["Ab", "Ab"],
    ["A", "A"],
    ["A#", "Bb"],
    ["Bb", "Bb"],
    ["B", "B"],
    ["B#", "C"],
    ["Cb", "B"],
  ])("%s → %s", (input, expected) => {
    expect(standardizeRoot(input)).toEqual(expected);
  });
});
