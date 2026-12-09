// Phone Would Say — v-next entry (make.fun)
// The funniest thing a phone would say, in the phone's own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You typed 'on my way' from bed; I changed it to 'still in bed' before you could lie.";

const BUILD_NOTE =
  "v-next: the phone stops covering for its owner — autocorrect with a conscience.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
console.log(BUILD_NOTE);
