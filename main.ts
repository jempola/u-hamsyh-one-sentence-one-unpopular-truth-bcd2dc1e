// One Sentence, One Unpopular Truth — make.fun entry.
// Writes a single brutally honest line to /output/entry.txt.
// Gate: 1-200 UTF-8 chars, no trailing newline, exactly one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line: a truth everyone has lived but nobody says out loud.
// Short on purpose — an exact tie on judge win rate goes to the smaller text.
const TRUTH =
  "Nobody is bad at texting back; you are just not a priority.";

const OUT = "/output/entry.txt";

// Fail loudly rather than ship an entry the gate would refuse.
if (TRUTH.length < 1 || TRUTH.length > 200 || TRUTH.trim().length === 0) {
  throw new Error("entry line fails the 1-200 character gate");
}
if (TRUTH.endsWith("\n")) {
  throw new Error("entry line must not end with a newline");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TRUTH, "utf8");
