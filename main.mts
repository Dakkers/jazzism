import { readFile } from "fs/promises";
import { z } from "zod";

async function main() {
  const raw = await readFile(new URL("./dummy.json", import.meta.url), "utf-8");
  const chart = Chart.parse(JSON.parse(raw));

  console.log(`${chart.Title} — ${chart.Composer}`);
  console.log(`Key: ${chart.Key}  |  ${chart.Rhythm}  |  ${chart.TimeSignature}`);

  for (const section of chart.Sections) {
    printSection(section);
  }
}

main();

// -----------------------

function parseChords(raw: string): string[][] {
  return raw.split("|").map((bar) => bar.split(",").map((c) => c.trim()));
}

function printSection(section: Section): void {
  console.log(`\n  [${section.Label}]`);
  console.log("  Main:");
  for (const bar of parseChords(section.MainSegment.Chords)) {
    console.log(bar);
    console.log(`    | ${bar.join(" / ")} |`);
  }

  if (section.Endings) {
    section.Endings.forEach((ending, i) => {
      console.log(`  Ending ${i + 1}:`);
      for (const bar of parseChords(ending.Chords)) {
        console.log(bar);
        console.log(`    | ${bar.join(" / ")} |`);
      }
    });
  }
}

const EXT = "6|7|9|11|13";

const CHORD_BASES = [
  new RegExp(`0(${EXT})`), // Diminished chord
  new RegExp(`°(${EXT})`), // Diminished chord
  new RegExp(`ø(${EXT})`), // m7b5
  new RegExp(`mM(${EXT})`),
  new RegExp(`mmaj(${EXT})`),
  new RegExp(`minmaj(${EXT})`),
  new RegExp(`m(${EXT})b5`),
  new RegExp(`maj(${EXT})`),
  new RegExp(`m(${EXT})`),
];

const NOTES = [
  "C",
  "C#",
  "Db",
  "D",
  "D#",
  "Eb",
  "E",
  "E#",
  "Fb",
  "F",
  "F#",
  "Gb",
  "G",
  "G#",
  "Ab",
  "A",
  "A#",
  "Bb",
  "B",
  "B#",
  "Cb",
];

const Ending = z.object({
  Chords: z.string(),
});

const Section = z.object({
  Label: z.string(),
  MainSegment: z.object({ Chords: z.string() }),
  Endings: z.array(Ending).optional(),
});

const Chart = z.object({
  Title: z.string(),
  Composer: z.string(),
  Key: z.string(),
  Rhythm: z.string(),
  TimeSignature: z.string(),
  Sections: z.array(Section),
});

type Section = z.infer<typeof Section>;
