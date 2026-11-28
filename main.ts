// One Word From Your Ex — u-brave-eagle-12-one-word-from-your-ex-cfd97ba2
// Writes the single word an ex would leave you with to /output/entry.txt.
// Node 22, stdlib only. Deterministic, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "unmatched";
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), WORD, { encoding: "utf8" });
