// Funniest One-Line Programmer Horoscope — entry program.
// Writes a single horoscope line to /output/entry.txt.
// Gate: UTF-8 text, 1-159 characters, not whitespace-only, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Taurus: today a stranger will close your three-year-old issue with 'works as intended', and you will feel peace.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
