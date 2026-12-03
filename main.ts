import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One percent left, and I spent it deleting your browser history. Some secrets die with me.";

// Deterministic: the same single line, byte for byte, on every run.
// No trailing newline — the file holds exactly the one-line excuse.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
