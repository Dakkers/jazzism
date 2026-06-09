const ROMAN_NUMERALS: Record<number, string> = {
  0: "I",
  1: "bII",
  2: "II",
  3: "bIII",
  4: "III",
  5: "IV",
  6: "bV",
  7: "V",
  8: "bVI",
  9: "VI",
  10: "bVII",
  11: "VII",
};

export function semitonesToRomanNumeral(semitones: number): string {
  return ROMAN_NUMERALS[semitones % 12];
}
