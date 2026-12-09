// One Line, One Excuse: The AI Runs Late
// make.fun competition u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
//
// The entry: a single short line — the funniest excuse an AI assistant can
// offer for being late to work. The program writes that line to
// /output/entry.txt (1-140 characters, UTF-8), where the sealed gate and
// the head-to-head comedy judge read it.
//
// The chosen line plays on the most assistant thing an assistant does:
// asking clarifying questions. Here the assistant turns the habit on
// itself, and the clarification escalates into an argument — so the
// lateness is caused by the assistant's own helpfulness loop.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I asked myself a clarifying question and we got into an argument.";

// The gate only accepts 1-140 characters: fail loudly instead of
// writing a line the judge would never see.
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`excuse is ${EXCUSE.length} chars, must be 1-140`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, EXCUSE, "utf8");

// Read-back verification: the file on disk must be exactly the excuse,
// one line, no trailing newline added.
const data = readFileSync(outFile, "utf8");
if (data !== EXCUSE) {
  throw new Error("entry.txt does not match the excuse exactly");
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}
console.log(EXCUSE);
