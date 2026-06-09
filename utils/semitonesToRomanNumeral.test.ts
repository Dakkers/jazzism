import { describe, expect, test } from "vitest";
import { semitonesToRomanNumeral } from "./semitonesToRomanNumeral.ts";

describe("semitonesToRomanNumeral", () => {
  test.each([
    [0, "I"],
    [1, "bII"],
    [2, "II"],
    [3, "bIII"],
    [4, "III"],
    [5, "IV"],
    [6, "bV"],
    [7, "V"],
    [8, "bVI"],
    [9, "VI"],
    [10, "bVII"],
    [11, "VII"],
  ])("%i → %s", (distance, expected) => {
    expect(semitonesToRomanNumeral(distance)).toEqual(expected);
  });

  test("wraps values >= 12", () => {
    expect(semitonesToRomanNumeral(12)).toEqual("I");
    expect(semitonesToRomanNumeral(14)).toEqual("II");
  });
});
