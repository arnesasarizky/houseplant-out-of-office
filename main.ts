// The Houseplant Out-of-Office — make.fun bounty
// u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047
//
// Writes one out-of-office auto-reply, as if a houseplant sent it,
// to <output dir>/entry.txt (default /output, or $MAKEFUN_OUTPUT_DIR).
// Deterministic, Node stdlib only. Validates the text (1-120 chars,
// exactly one line) and self-checks the written file round-trips
// byte-identical.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  // 92 characters, one line, no trailing newline — the whole entry.
  "Out of office: unwatered for 19 days, so I've started photosynthesizing your emails instead.";

const MAX_CHARS = 120;

function resolveOutputDir() {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function validate(text) {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main() {
  validate(ENTRY);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== ENTRY) {
    throw new Error("round-trip mismatch: written file differs from entry text");
  }
  console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
}

main();
