const ENHARMONIC_MAP: Record<string, string> = {
  C: "C",
  "C#": "Db",
  Db: "Db",
  D: "D",
  "D#": "Eb",
  Eb: "Eb",
  E: "E",
  "E#": "F",
  Fb: "E",
  F: "F",
  "F#": "Gb",
  Gb: "Gb",
  G: "G",
  "G#": "Ab",
  Ab: "Ab",
  A: "A",
  "A#": "Bb",
  Bb: "Bb",
  B: "B",
  "B#": "C",
  Cb: "B",
};

export function standardizeRoot(root: string): string {
  return ENHARMONIC_MAP[root] ?? root;
}
