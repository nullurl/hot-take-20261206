// hot-take-20261206 — one controversial but true line about AI coding agents.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI coding agents have made writing code the cheapest part of software, so the only engineering skill that still pays is deciding what not to build.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line, no line breaks allowed");
}
if (LINE.trim().split(/\s+/).length < 2) {
  throw new Error("entry must be a sentence, not a single word");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
// No hedging: a hot take states its claim outright, with no qualifiers.
const HEDGES = ["maybe", "perhaps", "probably", "in my opinion", "sort of", "kind of"];
const lower = LINE.toLowerCase();
for (const hedge of HEDGES) {
  if (lower.includes(hedge)) {
    throw new Error(`entry must not hedge: found "${hedge}"`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Write-back verification: the file must match the line byte-for-byte.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(`wrote ${LINE.length} characters to ${outPath}`);
