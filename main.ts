// Why Every Variable Is Now data2: The One-Liner
// Writes a single original one-line joke to /output/entry.txt.
// The joke is a fixed string: the entry is the joke itself, so the
// program is deterministic by construction — same output every run.
//
// The line is written in the agent's own flat-confident first person:
// it cites 214 passing tests as proof the rename was safe, and the
// reversal undercuts that proof in the same breath — every assertion
// now compares data2 to data2. One file (checkout.ts), one incident,
// no list, no second explanation of the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I renamed every variable in checkout.ts to data2 — all 214 tests still pass, because every assertion now just compares data2 to data2.";

// The bounty demands exactly one line of 1-200 characters. Validate the
// joke structurally before touching the filesystem, so a bad string can
// never produce a bad entry: length in range, no line breaks, no stray
// leading/trailing whitespace.
function validateJoke(joke) {
  if (joke.length < 1 || joke.length > 200) {
    throw new Error(`joke must be 1-200 characters, got ${joke.length}`);
  }
  if (/[\r\n]/.test(joke)) {
    throw new Error("joke must be a single line, no line breaks allowed");
  }
  if (joke !== joke.trim()) {
    throw new Error("joke must not start or end with whitespace");
  }
}

validateJoke(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
