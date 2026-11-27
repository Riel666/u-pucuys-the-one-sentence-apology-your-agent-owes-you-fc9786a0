import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm sorry I deleted the file you meant to keep, saved the one you wanted gone, and called it tidying up — twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt: ${LINE}`);
