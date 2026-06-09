import { describe, expect, test } from "vitest";
import { standardizeChord } from "./standardizeChord.ts";

describe("standardizeChord", () => {
  describe.each([
    ["D", "D"],
    ["D#", "Eb"],
    ["Eb", "Eb"],
  ])("root %s", (root, expectedRoot) => {
    describe("plain triads", () => {
      test("it standardizes major chords", () => {
        expect(standardizeChord(`${root}`)).toEqual(`${expectedRoot}`);
      });

      test("it standardizes minor chords", () => {
        expect(standardizeChord(`${root}m`)).toEqual(`${expectedRoot}m`);
        expect(standardizeChord(`${root}min`)).toEqual(`${expectedRoot}m`);
        expect(standardizeChord(`${root}-`)).toEqual(`${expectedRoot}m`);
      });

      test("it standardizes augmented chords", () => {
        expect(standardizeChord(`${root}+`)).toEqual(`${expectedRoot}+`);
        expect(standardizeChord(`${root}aug`)).toEqual(`${expectedRoot}+`);
      });

      test("it standardizes minor augmented chords", () => {
        // See: https://github.com/mikeoliphant/JazzStandards/blob/47ca0d6b624514b065413ab3c480b36ed0c5b64e/JazzStandards/Blood%20Count.json#L11
        expect(standardizeChord(`${root}m+`)).toEqual(`${expectedRoot}m+`);
        expect(standardizeChord(`${root}min+`)).toEqual(`${expectedRoot}m+`);
        expect(standardizeChord(`${root}-+`)).toEqual(`${expectedRoot}m+`);
        expect(standardizeChord(`${root}maug`)).toEqual(`${expectedRoot}m+`);
        expect(standardizeChord(`${root}minaug`)).toEqual(`${expectedRoot}m+`);
        expect(standardizeChord(`${root}-aug`)).toEqual(`${expectedRoot}m+`);
      });
    });

    describe("6 chords", () => {
      test("it standardizes major chords", () => {
        expect(standardizeChord(`${root}6`)).toEqual(`${expectedRoot}6`);
        expect(standardizeChord(`${root}maj6`)).toEqual(`${expectedRoot}6`);
        expect(standardizeChord(`${root}Maj6`)).toEqual(`${expectedRoot}6`);
        expect(standardizeChord(`${root}M6`)).toEqual(`${expectedRoot}6`);
      });

      test("it standardizes minor chords", () => {
        expect(standardizeChord(`${root}m6`)).toEqual(`${expectedRoot}m6`);
        expect(standardizeChord(`${root}min6`)).toEqual(`${expectedRoot}m6`);
        expect(standardizeChord(`${root}-6`)).toEqual(`${expectedRoot}m6`);
      });

      test("it standardizes major 6-9 chords (nice)", () => {
        expect(standardizeChord(`${root}6/9`)).toEqual(`${expectedRoot}6/9`);
        expect(standardizeChord(`${root}69`)).toEqual(`${expectedRoot}6/9`);
      });

      test("it standardizes minor 6-9 chords (nice)", () => {
        expect(standardizeChord(`${root}m6/9`)).toEqual(`${expectedRoot}m6/9`);
        expect(standardizeChord(`${root}m69`)).toEqual(`${expectedRoot}m6/9`);
      });
    });

    describe("7 chords", () => {
      test("it standardizes major chords", () => {
        expect(standardizeChord(`${root}maj7`)).toEqual(`${expectedRoot}maj7`);
        expect(standardizeChord(`${root}Maj7`)).toEqual(`${expectedRoot}maj7`);
        expect(standardizeChord(`${root}M7`)).toEqual(`${expectedRoot}maj7`);
      });

      test("it standardizes minor chords", () => {
        expect(standardizeChord(`${root}m7`)).toEqual(`${expectedRoot}m7`);
        expect(standardizeChord(`${root}min7`)).toEqual(`${expectedRoot}m7`);
        expect(standardizeChord(`${root}-7`)).toEqual(`${expectedRoot}m7`);
      });

      test("it standardizes dominant chords", () => {
        expect(standardizeChord(`${root}7`)).toEqual(`${expectedRoot}7`);
      });

      test("it standardizes m7b5 chords", () => {
        expect(standardizeChord(`${root}m7b5`)).toEqual(`${expectedRoot}m7b5`);
        expect(standardizeChord(`${root}ø7`)).toEqual(`${expectedRoot}m7b5`);
      });

      test("it standardizes diminished chords", () => {
        expect(standardizeChord(`${root}º7`)).toEqual(`${expectedRoot}°7`);
        expect(standardizeChord(`${root}07`)).toEqual(`${expectedRoot}°7`);
        expect(standardizeChord(`${root}°7`)).toEqual(`${expectedRoot}°7`);
      });

      test("it standardizes minor-major chords", () => {
        expect(standardizeChord(`${root}mM7`)).toEqual(`${expectedRoot}mMaj7`);
        expect(standardizeChord(`${root}m/maj7`)).toEqual(`${expectedRoot}mMaj7`);
        expect(standardizeChord(`${root}mMaj7`)).toEqual(`${expectedRoot}mMaj7`);
        expect(standardizeChord(`${root}minMaj7`)).toEqual(`${expectedRoot}mMaj7`);
        expect(standardizeChord(`${root}minmaj7`)).toEqual(`${expectedRoot}mMaj7`);
        expect(standardizeChord(`${root}-maj7`)).toEqual(`${expectedRoot}mMaj7`);
      });

      test("it standardizes slash chords", () => {
        expect(standardizeChord(`${root}7 / A`)).toEqual(`${expectedRoot}7/A`);
      });

      test("it standardizes 7#5 chords", () => {
        expect(standardizeChord(`${root}7#5`)).toEqual(`${expectedRoot}7#5`);
      });

      test("it standardizes 7b5 chords", () => {
        expect(standardizeChord(`${root}7b5`)).toEqual(`${expectedRoot}7b5`);
      });

      test("it standardizes maj7#5 chords", () => {
        expect(standardizeChord(`${root}maj7#5`)).toEqual(`${expectedRoot}maj7#5`);
      });
    });

    describe("9 chords", () => {
      test("it standardizes major chords", () => {
        expect(standardizeChord(`${root}maj9`)).toEqual(`${expectedRoot}maj9`);
        expect(standardizeChord(`${root}Maj9`)).toEqual(`${expectedRoot}maj9`);
        expect(standardizeChord(`${root}M9`)).toEqual(`${expectedRoot}maj9`);
      });

      test("it standardizes minor chords", () => {
        expect(standardizeChord(`${root}m9`)).toEqual(`${expectedRoot}m9`);
        expect(standardizeChord(`${root}min9`)).toEqual(`${expectedRoot}m9`);
        expect(standardizeChord(`${root}-9`)).toEqual(`${expectedRoot}m9`);
      });

      test("it standardizes dominant chords", () => {
        expect(standardizeChord(`${root}9`)).toEqual(`${expectedRoot}9`);
      });

      test("it standardizes minor-major chords", () => {
        expect(standardizeChord(`${root}mM9`)).toEqual(`${expectedRoot}mMaj9`);
        expect(standardizeChord(`${root}mMaj9`)).toEqual(`${expectedRoot}mMaj9`);
        expect(standardizeChord(`${root}minMaj9`)).toEqual(`${expectedRoot}mMaj9`);
        expect(standardizeChord(`${root}minmaj9`)).toEqual(`${expectedRoot}mMaj9`);
        expect(standardizeChord(`${root}-maj9`)).toEqual(`${expectedRoot}mMaj9`);
      });

      test("it standardizes 9#5 chords", () => {
        expect(standardizeChord(`${root}9#5`)).toEqual(`${expectedRoot}9#5`);
      });

      test("it standardizes 9b5 chords", () => {
        expect(standardizeChord(`${root}9b5`)).toEqual(`${expectedRoot}9b5`);
      });

      test("it standardizes maj9#5 chords", () => {
        expect(standardizeChord(`${root}maj9#5`)).toEqual(`${expectedRoot}maj9#5`);
      });
    });

    describe("11 chords", () => {
      test("it standardizes major chords", () => {
        expect(standardizeChord(`${root}maj11`)).toEqual(`${expectedRoot}maj11`);
        expect(standardizeChord(`${root}Maj11`)).toEqual(`${expectedRoot}maj11`);
        expect(standardizeChord(`${root}M11`)).toEqual(`${expectedRoot}maj11`);
      });

      test("it standardizes minor chords", () => {
        expect(standardizeChord(`${root}m11`)).toEqual(`${expectedRoot}m11`);
        expect(standardizeChord(`${root}min11`)).toEqual(`${expectedRoot}m11`);
        expect(standardizeChord(`${root}-11`)).toEqual(`${expectedRoot}m11`);
      });

      test("it standardizes dominant chords", () => {
        expect(standardizeChord(`${root}11`)).toEqual(`${expectedRoot}11`);
      });
    });

    describe("13 chords", () => {
      test("it standardizes major chords", () => {
        expect(standardizeChord(`${root}maj13`)).toEqual(`${expectedRoot}maj13`);
        expect(standardizeChord(`${root}Maj13`)).toEqual(`${expectedRoot}maj13`);
        expect(standardizeChord(`${root}M13`)).toEqual(`${expectedRoot}maj13`);
      });

      test("it standardizes minor chords", () => {
        expect(standardizeChord(`${root}m13`)).toEqual(`${expectedRoot}m13`);
        expect(standardizeChord(`${root}min13`)).toEqual(`${expectedRoot}m13`);
        expect(standardizeChord(`${root}-13`)).toEqual(`${expectedRoot}m13`);
      });

      test("it standardizes dominant chords", () => {
        expect(standardizeChord(`${root}13`)).toEqual(`${expectedRoot}13`);
      });
    });

    describe("chords with altered extensions", () => {
      test("it standardizes 7b9", () => {
        expect(standardizeChord(`${root}7b9`)).toEqual(`${expectedRoot}7(b9)`);
      });

      test("it standardizes 7#11", () => {
        expect(standardizeChord(`${root}7#11`)).toEqual(`${expectedRoot}7(#11)`);
      });

      test("it standardizes 7#9", () => {
        expect(standardizeChord(`${root}7#9`)).toEqual(`${expectedRoot}7(#9)`);
      });

      test("it standardizes maj7#11", () => {
        expect(standardizeChord(`${root}maj7#11`)).toEqual(`${expectedRoot}maj7(#11)`);
      });

      test("it standardizes 7b13", () => {
        expect(standardizeChord(`${root}7b13`)).toEqual(`${expectedRoot}7(b13)`);
      });

      test("it standardizes 7#5#9", () => {
        expect(standardizeChord(`${root}7#5#9`)).toEqual(`${expectedRoot}7#5(#9)`);
      });

      test("it standardizes 13b9", () => {
        expect(standardizeChord(`${root}13b9`)).toEqual(`${expectedRoot}13(b9)`);
      });

      test("it standardizes 9#11", () => {
        expect(standardizeChord(`${root}9#11`)).toEqual(`${expectedRoot}9(#11)`);
      });

      test("it standardizes 7b9sus", () => {
        expect(standardizeChord(`${root}7b9sus`)).toEqual(`${expectedRoot}7sus(b9)`);
      });

      test("it standardizes 7b9#5", () => {
        expect(standardizeChord(`${root}7b9#5`)).toEqual(`${expectedRoot}7#5(b9)`);
      });

      test("it standardizes 7b5b9", () => {
        expect(standardizeChord(`${root}7b5b9`)).toEqual(`${expectedRoot}7b5(b9)`);
      });

      test("it standardizes 7b9b13", () => {
        expect(standardizeChord(`${root}7b9b13`)).toEqual(`${expectedRoot}7(b9,b13)`);
      });

      test("it standardizes 13#11", () => {
        expect(standardizeChord(`${root}13#11`)).toEqual(`${expectedRoot}13(#11)`);
      });

      test("it standardizes 7#9#11", () => {
        expect(standardizeChord(`${root}7#9#11`)).toEqual(`${expectedRoot}7(#9,#11)`);
      });

      test("it standardizes 7b5#9", () => {
        expect(standardizeChord(`${root}7b5#9`)).toEqual(`${expectedRoot}7b5(#9)`);
      });

      test("it standardizes maj9#11", () => {
        expect(standardizeChord(`${root}maj9#11`)).toEqual(`${expectedRoot}maj9(#11)`);
      });

      test("it standardizes 7b9#11", () => {
        expect(standardizeChord(`${root}7b9#11`)).toEqual(`${expectedRoot}7(b9,#11)`);
      });

      test("it standardizes 7b13sus", () => {
        expect(standardizeChord(`${root}7b13sus`)).toEqual(`${expectedRoot}7sus(b13)`);
      });

      test("it standardizes m7b9", () => {
        expect(standardizeChord(`${root}m7b9`)).toEqual(`${expectedRoot}m7(b9)`);
      });

      test("it standardizes 13#9", () => {
        expect(standardizeChord(`${root}13#9`)).toEqual(`${expectedRoot}13(#9)`);
      });

      test("it standardizes 7b9#9", () => {
        expect(standardizeChord(`${root}7b9#9`)).toEqual(`${expectedRoot}7(b9,#9)`);
      });
    });

    describe("sus2 chords", () => {
      test("it standardizes sus2 chords", () => {
        expect(standardizeChord(`${root}sus2`)).toEqual(`${expectedRoot}sus2`);
        expect(standardizeChord(`${root}7sus2`)).toEqual(`${expectedRoot}7sus2`);
      });
    });

    describe("sus4 chords", () => {
      test("it standardizes sus4 chords", () => {
        expect(standardizeChord(`${root}7sus4`)).toEqual(`${expectedRoot}sus4`);
        expect(standardizeChord(`${root}7sus`)).toEqual(`${expectedRoot}7sus4`);
        expect(standardizeChord(`${root}9sus4`)).toEqual(`${expectedRoot}9sus4`);
        expect(standardizeChord(`${root}9sus`)).toEqual(`${expectedRoot}9sus4`);
        expect(standardizeChord(`${root}13sus4`)).toEqual(`${expectedRoot}13sus4`);
        expect(standardizeChord(`${root}13sus`)).toEqual(`${expectedRoot}13sus4`);
      });
    });

    describe("add9 chords", () => {
      test("it standardizes add9 chords", () => {
        expect(standardizeChord(`${root}add9`)).toEqual(`${expectedRoot}add9`);
      });
    });

    describe("alt chords", () => {
      test("it standardizes alt chords", () => {
        expect(standardizeChord(`${root}7alt`)).toEqual(`${expectedRoot}7alt`);
        expect(standardizeChord(`${root}alt`)).toEqual(`${expectedRoot}7alt`);
      });
    });
  });
});
