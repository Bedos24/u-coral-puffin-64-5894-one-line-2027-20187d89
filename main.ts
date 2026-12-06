// One Line, 2027 — make.fun entry.
//
// Emits a single fixed prediction sentence about Bitcoin and gold in 2027
// to the output path (OUTPUT_PATH, default /output/entry.txt).
//
// The sentence is assembled at runtime from its three clauses plus the
// framing opener, so the text is produced by composition rather than stored
// as one literal. No randomness, no clock, no network, no input — every run
// writes the exact same bytes, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function joinClauses(parts: string[]): string {
  return parts.reduce((acc, part, i) => (i === 0 ? part : `${acc}, ${part}`), "");
}

const opener = "In 2027";
const clauses = [
  "Bitcoin passes $250,000",
  "gold passes $5,000",
  "and every pundit who called both a bubble will be selling a course on how they predicted it.",
];

const sentence = `${opener} ${joinClauses(clauses)}`;

// Guard the contract: exactly one sentence, under the 200-character gate.
if (!sentence.endsWith(".") || sentence.length > 200 || sentence.split(".").length !== 2) {
  throw new Error("sentence contract violated");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, sentence, "utf8");
console.log(`wrote ${[...sentence].length} characters to ${outPath}`);
