import { standardizeChord } from "./standardizeChord.mjs";

export function parseChords(input: string) {
  const result = [];

  for (const bar of input.split("|")) {
    result.push(
      bar
        .trim()
        .split(",")
        .map((el) => standardizeChord(el.trim())),
    );
  }

  return result;
}
