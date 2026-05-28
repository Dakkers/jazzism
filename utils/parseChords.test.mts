import { assert, describe, expect, test } from "vitest";
import { parseChords } from "./parseChords.mjs";

describe("parseChords", () => {
  test("it parses basic chords", () => {
    expect(parseChords("Dm7,G7 | Cmaj7")).toEqual([["Dm7", "G7"], ["Cmaj7"]]);
  });

  test("it parses diminished chords", () => {
    expect(parseChords("Dº7 | D07 | D°7")).toEqual([["D°7"], ["D°7"], ["D°7"]]);
  });

  test("it parses m7b5 chords", () => {
    expect(parseChords("Dm7b5 | Dø7")).toEqual([["Dm7b5"], ["Dm7b5"]]);
  });

  test("it parses slash chords", () => {
    expect(parseChords("D7/A|D7/A,Gmaj7|Gm7")).toEqual([["D7/A"], ["D7/A", "Gmaj7"], ["Gm7"]]);
  });
});
