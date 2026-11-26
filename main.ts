import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word to erase from the dictionary forever: "irregardless".
// The joke is the word itself -- it is the word that should not exist:
// a double negative dressed up as a real word, listed in the dictionary
// only as "nonstandard". Delete it and every argument about it ends.
// Fresh pick: the field will reach for "moist" or "queue" first.
const entry = "irregardless";

if (entry.length < 1 || entry.length > 77) {
  console.error("entry length out of range: " + entry.length);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);
console.log(entry);
process.exit(0);
