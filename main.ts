import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `3:07 AM — fridge: "you opened me four times tonight and chose nothing. the leftover dumplings have started a support group."
`;

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), ENTRY);
  } catch {
    mkdirSync("output", { recursive: true });
    writeFileSync(join("output", "entry.txt"), ENTRY);
  }
  // Print exactly one line; entry.txt keeps its trailing newline for file readers.
  console.log(ENTRY.trimEnd());
}

main();
