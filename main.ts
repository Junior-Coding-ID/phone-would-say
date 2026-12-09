// main.ts — "The Funniest Thing Your Phone Would Say" v-next (build3, FIX output dir)
// Membaca entry.txt (1 baris, 1-200 karakter) lalu menulisnya byte-identik
// ke stdout dan ke <outDir>/entry.txt, dengan outDir dipilih:
//   1. --output <path>  (bila diberikan; path file, direktorinya dipakai)
//   2. $MAKEFUN_OUTPUT_DIR (bila diset dan tidak kosong; dipakai sebagai direktori)
//   3. /output (direktori grader; fallback default)
// Ditulis fresh di sesi ini, tanpa menyalin build lain.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

// Resolusi direktori output (prioritas: --output > $MAKEFUN_OUTPUT_DIR > /output).
const outArg = process.argv.indexOf("--output");
const envDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
const outDir =
  outArg >= 0 && process.argv[outArg + 1]
    ? dirname(process.argv[outArg + 1])
    : envDir !== ""
      ? envDir
      : "/output";
const outPath = join(outDir, "entry.txt");

const text = readFileSync(entryPath, "utf8");

if (text.length < 1 || text.length > 200) {
  console.error(`entry.txt harus 1-200 karakter, dapat ${text.length}`);
  process.exit(1);
}
if (text.includes("\n") || text.includes("\r")) {
  console.error("entry.txt harus tepat 1 baris (tanpa newline)");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text, "utf8");
// Self-check: baca balik file output, harus byte-identik dengan entry.txt
// (perbandingan byte-level, bukan sekadar string).
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(text, "utf8"))) {
  console.error("output tertulis tidak byte-identik dengan entry.txt");
  process.exit(1);
}
console.error(`entry.txt tertulis ke ${outPath}`);
process.stdout.write(text);
