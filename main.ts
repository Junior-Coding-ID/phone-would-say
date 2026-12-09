import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = "You gave me a duck ringtone, forgot to silence me at your interview, and I got the callback.";

function resolveOutDir(): string {
  const argv = process.argv.slice(2);
  const flagIndex = argv.indexOf("--output");
  if (flagIndex >= 0 && argv[flagIndex + 1]) {
    return path.dirname(path.resolve(argv[flagIndex + 1]));
  }
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") {
    return path.resolve(envDir);
  }
  return "/output";
}

function main(): void {
  const outDir = resolveOutDir();
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, "utf8");
  const back = fs.readFileSync(outPath);
  if (!back.equals(Buffer.from(ENTRY, "utf8"))) {
    console.error("verification failed: read-back differs from ENTRY");
    process.exit(1);
  }
  console.error(`verified byte-for-byte: ${outPath} (${ENTRY.length} chars)`);
}

main();

