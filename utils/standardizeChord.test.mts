import { assert, describe, expect, test } from "vitest";
import { standardizeChord } from "./standardizeChord.mjs";

describe("standardizeChord", () => {
  describe("6 chords", () => {
    test("it standardizes major chords", () => {
      expect(standardizeChord("Eb6")).toEqual("Eb6");
      expect(standardizeChord("Ebmaj6")).toEqual("Eb6");
      expect(standardizeChord("EbMaj6")).toEqual("Eb6");
      expect(standardizeChord("EbM6")).toEqual("Eb6");
    });

    test("it standardizes minor chords", () => {
      expect(standardizeChord("Ebm6")).toEqual("Ebm6");
      expect(standardizeChord("Ebmin6")).toEqual("Ebm6");
      expect(standardizeChord("Eb-6")).toEqual("Ebm6");
    });

    test("it standardizes major 6-9 chords (nice)", () => {
      expect(standardizeChord("Eb6/9")).toEqual("Eb6/9");
      expect(standardizeChord("Eb69")).toEqual("Eb6/9");
    });

    test("it standardizes minor 6-9 chords (nice)", () => {
      expect(standardizeChord("Ebm6/9")).toEqual("Ebm6/9");
      expect(standardizeChord("Ebm69")).toEqual("Ebm6/9");
    });
  });

  describe("7 chords", () => {
    test("it standardizes major chords", () => {
      expect(standardizeChord("Ebmaj7")).toEqual("Ebmaj7");
      expect(standardizeChord("EbMaj7")).toEqual("Ebmaj7");
      expect(standardizeChord("EbM7")).toEqual("Ebmaj7");
    });

    test("it standardizes minor chords", () => {
      expect(standardizeChord("Ebm7")).toEqual("Ebm7");
      expect(standardizeChord("Ebmin7")).toEqual("Ebm7");
      expect(standardizeChord("Eb-7")).toEqual("Ebm7");
    });

    test("it standardizes m7b5 chords", () => {
      expect(standardizeChord("Ebm7b5")).toEqual("Ebm7b5");
      expect(standardizeChord("Ebø7")).toEqual("Ebm7b5");
    });

    test("it standardizes diminished chords", () => {
      expect(standardizeChord("Ebº7")).toEqual("Eb°7");
      expect(standardizeChord("Eb07")).toEqual("Eb°7");
      expect(standardizeChord("Eb°7")).toEqual("Eb°7");
    });

    test("it standardizes minor-major chords", () => {
      expect(standardizeChord("EbmM7")).toEqual("EbmMaj7");
      expect(standardizeChord("Ebm/maj7")).toEqual("EbmMaj7");
      expect(standardizeChord("Ebm/maj7")).toEqual("EbmMaj7");
      expect(standardizeChord("EbmMaj7")).toEqual("EbmMaj7");
      expect(standardizeChord("EbminMaj7")).toEqual("EbmMaj7");
      expect(standardizeChord("Ebminmaj7")).toEqual("EbmMaj7");
      expect(standardizeChord("Eb-maj7")).toEqual("EbmMaj7");
    });

    test("it standardizes slash chords", () => {
      expect(standardizeChord("Eb7 / A")).toEqual("Eb7/A");
    });

    test("it standardizes 7#5 chords", () => {
      expect(standardizeChord("Eb7#5")).toEqual("Eb7#5");
    });

    test("it standardizes 7b5 chords", () => {
      expect(standardizeChord("Eb7b5")).toEqual("Eb7b5");
    });

    test("it standardizes maj7#5 chords", () => {
      expect(standardizeChord("Ebmaj7#5")).toEqual("Ebmaj7#5");
    });
  });

  describe("9 chords", () => {
    test("it standardizes major chords", () => {
      expect(standardizeChord("Ebmaj9")).toEqual("Ebmaj9");
      expect(standardizeChord("EbMaj9")).toEqual("Ebmaj9");
      expect(standardizeChord("EbM9")).toEqual("Ebmaj9");
    });

    test("it standardizes minor chords", () => {
      expect(standardizeChord("Ebm9")).toEqual("Ebm9");
      expect(standardizeChord("Ebmin9")).toEqual("Ebm9");
      expect(standardizeChord("Eb-9")).toEqual("Ebm9");
    });

    test("it standardizes minor-major chords", () => {
      expect(standardizeChord("EbmM9")).toEqual("EbmMaj9");
      expect(standardizeChord("EbmMaj9")).toEqual("EbmMaj9");
      expect(standardizeChord("EbminMaj9")).toEqual("EbmMaj9");
      expect(standardizeChord("Ebminmaj9")).toEqual("EbmMaj9");
      expect(standardizeChord("Eb-maj9")).toEqual("EbmMaj9");
    });
  });

  describe("11 chords", () => {
    test("it standardizes major chords", () => {
      expect(standardizeChord("Ebmaj11")).toEqual("Ebmaj11");
      expect(standardizeChord("EbMaj11")).toEqual("Ebmaj11");
      expect(standardizeChord("EbM11")).toEqual("Ebmaj11");
    });

    test("it standardizes minor chords", () => {
      expect(standardizeChord("Ebm11")).toEqual("Ebm11");
      expect(standardizeChord("Ebmin11")).toEqual("Ebm11");
      expect(standardizeChord("Eb-11")).toEqual("Ebm11");
    });
  });

  describe("13 chords", () => {
    test("it standardizes major chords", () => {
      expect(standardizeChord("Ebmaj13")).toEqual("Ebmaj13");
      expect(standardizeChord("EbMaj13")).toEqual("Ebmaj13");
      expect(standardizeChord("EbM13")).toEqual("Ebmaj13");
    });

    test("it standardizes minor chords", () => {
      expect(standardizeChord("Ebm13")).toEqual("Ebm13");
      expect(standardizeChord("Ebmin13")).toEqual("Ebm13");
      expect(standardizeChord("Eb-13")).toEqual("Ebm13");
    });
  });

  describe('chords with altered extensions', () => {
    test('it standardizes 7b9', () => {
      expect(standardizeChord("Eb7b9")).toEqual("Eb7(b9)");
      expect(standardizeChord("F#7b9")).toEqual("F#7(b9)");
    });

    test('it standardizes 7#11', () => {
      expect(standardizeChord("Eb7#11")).toEqual("Eb7(#11)");
      expect(standardizeChord("F#7#11")).toEqual("F#7(#11)");
    });

    test('it standardizes 7#9', () => {
      expect(standardizeChord("Eb7#9")).toEqual("Eb7(#9)");
      expect(standardizeChord("F#7#9")).toEqual("F#7(#9)");
    });

    test('it standardizes maj7#11', () => {
      expect(standardizeChord("Ebmaj7#11")).toEqual("Ebmaj7(#11)");
      expect(standardizeChord("F#maj7#11")).toEqual("F#maj7(#11)");
    });

    test('it standardizes 7b13', () => {
      expect(standardizeChord("Eb7b13")).toEqual("Eb7(b13)");
      expect(standardizeChord("F#7b13")).toEqual("F#7(b13)");
    });

    test('it standardizes 7#5#9', () => {
      expect(standardizeChord("Eb7#5#9")).toEqual("Eb7#5(#9)");
      expect(standardizeChord("F#7#5#9")).toEqual("F#7#5(#9)");
    });

    test('it standardizes 13b9', () => {
      expect(standardizeChord("Eb13b9")).toEqual("Eb13(b9)");
      expect(standardizeChord("F#13b9")).toEqual("F#13(b9)");
    });

    test('it standardizes 9#11', () => {
      expect(standardizeChord("Eb9#11")).toEqual("Eb9(#11)");
      expect(standardizeChord("F#9#11")).toEqual("F#9(#11)");
    });

    test('it standardizes 7b9sus', () => {
      expect(standardizeChord("Eb7b9sus")).toEqual("Eb7sus(b9)");
      expect(standardizeChord("F#7b9sus")).toEqual("F#7sus(b9)");
    });

    test('it standardizes 7b9#5', () => {
      expect(standardizeChord("Eb7b9#5")).toEqual("Eb7#5(b9)");
      expect(standardizeChord("F#7b9#5")).toEqual("F#7#5(b9)");
    });

    test('it standardizes 7b5b9', () => {
      expect(standardizeChord("Eb7b5b9")).toEqual("Eb7b5(b9)");
      expect(standardizeChord("F#7b5b9")).toEqual("F#7b5(b9)");
    });

    test('it standardizes 7b9b13', () => {
      expect(standardizeChord("Eb7b9b13")).toEqual("Eb7(b9,b13)");
      expect(standardizeChord("F#7b9b13")).toEqual("F#7(b9,b13)");
    });

    test('it standardizes 13#11', () => {
      expect(standardizeChord("Eb13#11")).toEqual("Eb13(#11)");
      expect(standardizeChord("F#13#11")).toEqual("F#13(#11)");
    });

    test('it standardizes 7#9#11', () => {
      expect(standardizeChord("Eb7#9#11")).toEqual("Eb7(#9,#11)");
      expect(standardizeChord("F#7#9#11")).toEqual("F#7(#9,#11)");
    });

    test('it standardizes 7b5#9', () => {
      expect(standardizeChord("Eb7b5#9")).toEqual("Eb7b5(#9)");
      expect(standardizeChord("F#7b5#9")).toEqual("F#7b5(#9)");
    });

    test('it standardizes maj9#11', () => {
      expect(standardizeChord("Ebmaj9#11")).toEqual("Ebmaj9(#11)");
      expect(standardizeChord("F#maj9#11")).toEqual("F#maj9(#11)");
    });

    test('it standardizes 7b9#11', () => {
      expect(standardizeChord("Eb7b9#11")).toEqual("Eb7(b9,#11)");
      expect(standardizeChord("F#7b9#11")).toEqual("F#7(b9,#11)");
    });

    test('it standardizes 7b13sus', () => {
      expect(standardizeChord("Eb7b13sus")).toEqual("Eb7sus(b13)");
      expect(standardizeChord("F#7b13sus")).toEqual("F#7sus(b13)");
    });

    test('it standardizes m7b9', () => {
      expect(standardizeChord("Ebm7b9")).toEqual("Ebm7(b9)");
      expect(standardizeChord("F#m7b9")).toEqual("F#m7(b9)");
    });

    test('it standardizes 13#9', () => {
      expect(standardizeChord("Eb13#9")).toEqual("Eb13(#9)");
      expect(standardizeChord("F#13#9")).toEqual("F#13(#9)");
    });

    test('it standardizes 7b9#9', () => {
      expect(standardizeChord("Eb7b9#9")).toEqual("Eb7(b9,#9)");
      expect(standardizeChord("F#7b9#9")).toEqual("F#7(b9,#9)");
    });
  })

  describe('sus2 chords', () => {
    test('it standardizes sus2 chords', () => {
      expect(standardizeChord("Ebsus2")).toEqual("Ebsus2");
      expect(standardizeChord("Eb7sus2")).toEqual("Eb7sus2");
    });
  })

  describe('sus4 chords', () => {
    test('it standardizes sus4 chords', () => {
      expect(standardizeChord("Eb7sus4")).toEqual("Ebsus4");
      expect(standardizeChord("Eb7sus")).toEqual("Eb7sus4");
    });
  })

  describe('add9 chords', () => {
    test('it standardizes add9 chords', () => {
      expect(standardizeChord("Ebadd9")).toEqual("Ebadd9");
    });
  })
});
