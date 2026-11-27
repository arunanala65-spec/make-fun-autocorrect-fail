import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Dinner's ready! Made your favorite pasta with garlic beard and extra cheese, just how you like it";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`Entry must be 1-199 characters, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
