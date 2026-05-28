import { describe, expect, test } from "vitest";
import { parseChords } from "./parseChords.mjs";

describe("parseChords", () => {
  test("it parses 1 chord per bar", () => {
    expect(parseChords("G7 | Cmaj7")).toEqual([["G7"], ["Cmaj7"]]);
  });

  test("it parses 2 chords per bar", () => {
    expect(parseChords("Dm7,G7 | Cmaj7,C7")).toEqual([
      ["Dm7", "G7"],
      ["Cmaj7", "C7"],
    ]);
  });

  test("it parses slash chords", () => {
    expect(parseChords("D7/A|D7/A,Gmaj7|Gm7")).toEqual([["D7/A"], ["D7/A", "Gmaj7"], ["Gm7"]]);
  });

  test("it parses chords with altered extensions", () => {
    expect(parseChords("D7(#9)")).toEqual([["D7(#9)"]]);
  });

  test("it parses (and filters) duplicated chords", () => {
    expect(parseChords("D7,D7|G7")).toEqual([["D7"], ["G7"]]);
  });

  test("it parses chords that are in brackets", () => {
    // See: https://github.com/mikeoliphant/JazzStandards/blob/47ca0d6b624514b065413ab3c480b36ed0c5b64e/JazzStandards/Israel.json#L10
    expect(
      parseChords(
        "Gm(Gm7),GmMaj7|Gm7(C7),Gm6|Dm7(Fmaj7),Em7|Fmaj7(Bbmaj7)|Bb7(Em7b5)|A7(b9)|Dm,F7|Bb7(A7(b13)),A7(b13)",
      ),
    ).toEqual([
      ["Gm", "Gm7", "GmMaj7"],
      ["Gm7", "C7", "Gm6"],
      ["Dm7", "Fmaj7", "Em7"],
      ["Fmaj7", "Bbmaj7"],
      ["Bb7", "Em7b5"],
      ["A7(b9)"],
      ["Dm", "F7"],
      ["Bb7", "A7(b13)"],
    ]);
  });
});
