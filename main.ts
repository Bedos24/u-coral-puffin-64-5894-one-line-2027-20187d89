// One Line, 2027 — make.fun entry.
//
// Writes one fixed sentence — a bold, specific prediction about Bitcoin and
// gold in 2027 — to /output/entry.txt.
//
// Deterministic by construction: the sentence is a constant, there is no
// randomness, no clock, no network and no input. Every run writes the exact
// same bytes. The sentence is 1 sentence, 145 characters, under the
// 200-character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "In 2027 Bitcoin passes $250,000, gold passes $5,000, and every pundit who called both a bubble will be selling a course on how they predicted it.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, SENTENCE, "utf8");
console.log(`wrote ${[...SENTENCE].length} characters to ${outPath}`);
