// One-Star Earth: An Alien's Verdict entry: writes the review to /output/entry.txt.
// Gate: 1-250 characters, at most two sentences; the text is 177 characters (178 with trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "Arrivals took three hours, most of it spent watching one officer stamp the same form four times. One star — the planet is scenic, but nobody here seems to enjoy having visitors.\n";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line);
