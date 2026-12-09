// Phone Would Say — v-next entry (make.fun)
// The funniest thing a phone would say, in the phone's own voice.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You typed 'on my way' from bed; I changed it to 'still in bed' before you could lie.";

const BUILD_NOTE =
  "v-next: the phone stops covering for its owner — autocorrect with a conscience.";

// Gate RULES.txt: /output/entry.txt UTF-8, 1-200 karakter, bukan whitespace-only.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry harus 1-200 karakter, dapat ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry tidak boleh hanya whitespace");
}

// Resolusi direktori output eksplisit: pakai $MAKEFUN_OUTPUT_DIR bila diset,
// kalau tidak, fallback ke /output (direktori grader) dan beri tahu lewat log.
function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    console.log(`Output dir dari MAKEFUN_OUTPUT_DIR: ${fromEnv}`);
    return fromEnv;
  }
  console.log("MAKEFUN_OUTPUT_DIR tidak diset — fallback ke /output");
  return "/output";
}

try {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Tulis atomik: tulis ke file temp lalu rename, supaya tidak ada entry setengah tulis.
  const tmpPath = `${outPath}.tmp-${process.pid}`;
  writeFileSync(tmpPath, ENTRY, "utf8");
  renameSync(tmpPath, outPath);
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
  console.log(BUILD_NOTE);
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(
    "GAGAL menulis entry: tidak bisa membuat direktori output atau menulis entry.txt. " +
      `Periksa izin tulis direktori output (MAKEFUN_OUTPUT_DIR atau /output). Detail: ${msg}`,
  );
  process.exit(1);
}
