import { describe, expect, test } from "vitest";
import { calculateRootDistance } from "./calculateRootDistance.ts";
import { NOTES } from "./constants.ts";

describe("calculateRootDistance", () => {
  describe.each(NOTES)("root %s", (root) => {
    test("it calculates distance correctly", () => {
      const idx = NOTES.indexOf(root);

      for (const otherRoot of NOTES) {
        const otherIdx = NOTES.indexOf(otherRoot);

        if (idx === otherIdx) {
          expect(calculateRootDistance(root, otherRoot)).toEqual(0);
        } else if (idx < otherIdx) {
          expect(calculateRootDistance(root, otherRoot)).toEqual(otherIdx - idx);
        } else {
          expect(calculateRootDistance(root, otherRoot)).toEqual(otherIdx - idx + NOTES.length);
        }
      }
    });
  });
});
