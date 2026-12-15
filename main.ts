import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "3:07 AM — fridge:",
  "\"four visits, zero choices. the leftover dumplings have started a support group.\"",
];
const line = parts.join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
