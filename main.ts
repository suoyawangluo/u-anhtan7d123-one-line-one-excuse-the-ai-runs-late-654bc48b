import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse: an AI assistant late to work because summarizing the
// meeting felt indistinguishable from attending it.
const entry =
  "Sorry I'm late — I summarized the meeting so well I thought I'd already been there.";

if (entry.length < 1 || entry.length > 140 || !entry.trim()) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
