import * as fs from "node:fs";
import * as path from "node:path";

// Quantum One-Liner Sprint — one funny line spoken by a quantum computer.
// The joke turns on decoherence: a quantum computer is brilliant only while
// nobody disturbs it, and the most mundane disturbance (a door opening)
// collapses the whole thing. No physics lecture, no cat, no pun on jargon.
const LINE =
  "I spent the whole simulation in every state at once, then you looked, and now I just have this one really embarrassing opinion.";

// The competition gate: entry.txt must be 1–280 characters of non-whitespace
// UTF-8 text. Enforce it here so a bad line fails loudly instead of scoring 0.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE, "utf8");
fs.chmodSync(outFile, 0o644);
