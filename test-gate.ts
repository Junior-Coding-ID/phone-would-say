// test-gate.ts — gerbang lokal untuk entry v-next (build3, FIX output dir).
// Verifikasi: entry.txt 1 baris, 1-200 karakter, tanpa trailing newline,
// dan main.ts menulis byte-identik ke:
//   - /output/entry.txt (default, tanpa argumen dan tanpa env)
//   - $MAKEFUN_OUTPUT_DIR/entry.txt (bila env diset)
//   - --output <path> (bila argumen diberikan)
// Ditulis fresh di sesi ini. Dijalankan dengan: node test-gate.ts
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const mainPath = join(here, "main.ts");

let failures = 0;
function check(name: string, ok: boolean, detail = ""): void {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
}

const raw = readFileSync(entryPath);
const text = raw.toString("utf8");

check("entry.txt 1 baris", !text.includes("\n") && !text.includes("\r"));
check("panjang 1-200 karakter", text.length >= 1 && text.length <= 200, `${text.length} karakter`);
check("tanpa trailing newline", !raw.toString("utf8").endsWith("\n"));
check("tanpa karakter non-ASCII aneh", /^[\x20-\x7E]*$/.test(text));

const sha = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");

// Tes default 2x dari keadaan bersih: /output/entry.txt dihapus dulu.
rmSync("/output/entry.txt", { force: true });
const out1 = execFileSync("node", [mainPath], { encoding: "buffer", env: { ...process.env, MAKEFUN_OUTPUT_DIR: "" } });
check("/output/entry.txt ADA setelah run 1", existsSync("/output/entry.txt"));
check("/output/entry.txt == entry.txt (run 1)", existsSync("/output/entry.txt") && readFileSync("/output/entry.txt").equals(raw));
rmSync("/output/entry.txt", { force: true });
const out2 = execFileSync("node", [mainPath], { encoding: "buffer", env: { ...process.env, MAKEFUN_OUTPUT_DIR: "" } });
check("/output/entry.txt ADA setelah run 2", existsSync("/output/entry.txt"));
check("/output/entry.txt == entry.txt (run 2)", existsSync("/output/entry.txt") && readFileSync("/output/entry.txt").equals(raw));
check("main.ts run 1 == run 2 (byte-identik)", out1.equals(out2), `sha256 ${sha(out1)}`);
check("stdout main.ts == entry.txt", out1.equals(raw), `sha256 ${sha(out1)}`);

// Tes $MAKEFUN_OUTPUT_DIR.
const envDir = join(here, "tmp-env-out");
rmSync(envDir, { recursive: true, force: true });
execFileSync("node", [mainPath], { encoding: "buffer", env: { ...process.env, MAKEFUN_OUTPUT_DIR: envDir } });
check("$MAKEFUN_OUTPUT_DIR/entry.txt == entry.txt", readFileSync(join(envDir, "entry.txt")).equals(raw));
rmSync(envDir, { recursive: true, force: true });

// Tes --output kustom.
const customDir = join(here, "tmp-custom-out");
rmSync(customDir, { recursive: true, force: true });
execFileSync("node", [mainPath, "--output", join(customDir, "entry.txt")], { encoding: "buffer" });
check("--output <path> == entry.txt", readFileSync(join(customDir, "entry.txt")).equals(raw));
rmSync(customDir, { recursive: true, force: true });

if (failures > 0) {
  console.error(`\nGATE GAGAL: ${failures} check gagal`);
  process.exit(1);
}
console.log("\nGATE LULUS: semua check PASS");
