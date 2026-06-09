import { readFile } from "fs/promises";
import { parseChords } from "./utils/parseChords.ts";
import { chartSchema, type Section } from "./utils/schemas.ts";

main();

async function main() {
  const raw = await readFile(new URL("./dummy.json", import.meta.url), "utf-8");
  const chart = chartSchema.parse(JSON.parse(raw));

  console.log(`${chart.Title} — ${chart.Composer}`);
  console.log(`Key: ${chart.Key}  |  ${chart.Rhythm}  |  ${chart.TimeSignature}`);

  for (const section of chart.Sections) {
    printSection(section);
  }
}

// -----------------------

function printSection(section: Section): void {
  console.log(`\n  [${section.Label}]`);
  console.log("  Main:");
  for (const bar of parseChords(section.MainSegment.Chords)) {
    console.log(`    | ${bar.join("  ")} |`);
  }

  if (section.Endings) {
    section.Endings.forEach((ending, i) => {
      console.log(`  Ending ${i + 1}:`);
      for (const bar of parseChords(ending.Chords)) {
        console.log(`    | ${bar.join(" / ")} |`);
      }
    });
  }
}
