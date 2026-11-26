// Houseplant Out-of-Office — a one-line out-of-office message, as if
// written by a neglected houseplant that has taken over the inbox.
//
// The entry is a single line of at most 120 characters. This script keeps
// the line in one clearly-named constant, checks it against the contest
// limits, writes it to entry.txt inside the output directory, and then
// reads the file back to prove the bytes on disk match exactly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The judged entry. Exactly one line, 92 characters, no trailing newline
// in the string itself — the file gets one trailing newline instead.
const OUT_OF_OFFICE_LINE =
  "Out of office: unwatered for 19 days, so I've started photosynthesizing your emails instead.";

const MAX_LINE_LENGTH = 120;

function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `entry must be 1-${MAX_LINE_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  checkLine(OUT_OF_OFFICE_LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  const payload = OUT_OF_OFFICE_LINE + "\n";
  writeFileSync(target, payload, "utf8");

  // Round-trip guard: what we wrote must be byte-identical when read back,
  // and the file must still hold exactly one line of text.
  const roundTripped = readFileSync(target, "utf8");
  if (roundTripped !== payload) {
    throw new Error(`round-trip mismatch in ${target}`);
  }
  if (roundTripped.trimEnd().split("\n").length !== 1) {
    throw new Error(`expected one line in ${target}`);
  }

  console.log(`wrote ${OUT_OF_OFFICE_LINE.length}-char entry to ${target}`);
}

main();
