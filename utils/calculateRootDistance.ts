import { NOTES } from "./constants.ts";

export function calculateRootDistance(root1: string, root2: string): number {
  const idx1 = NOTES.indexOf(root1);
  const idx2 = NOTES.indexOf(root2);
  return (idx2 - idx1 + NOTES.length) % NOTES.length;
}
