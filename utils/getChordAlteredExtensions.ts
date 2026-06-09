import { getChordExtensions } from "./getChordExtensions.ts";

export function getChordAlteredExtensions(chord: string): string[] {
  return getChordExtensions(chord).filter((e) => e.startsWith("b") || e.startsWith("#"));
}
