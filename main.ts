// Entry for the make.fun bounty "Texts From Your Future Self".
// Writes a single funny text from your future self (96 characters,
// under the 200-character gate) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one-liner, written exactly as submitted — no trailing newline,
// so the file holds exactly 96 characters.
const ENTRY = "Stop buying courses. Future you here: you finish none of them, and the cat still runs the house.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
