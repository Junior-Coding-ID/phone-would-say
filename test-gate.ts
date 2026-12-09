import { execSync } from "node:child_process";
import * as crypto from "node:crypto";
import * as fs from "node:fs";

const EXPECTED_SHA =
  "ee1d54ff59a58e1f962f7c9dbc5ef55ce3ba8381f243d7b7d7e76fa82482d947";

function sha256(file: string): string {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function runMain(dir: string): void {
  execSync("npx tsx main.ts", {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
    stdio: "inherit",
  });
}

function checkEntry(file: string): void {
  const buf = fs.readFileSync(file);
  if (buf.length !== 92) {
    throw new Error(`length ${buf.length} != 92`);
  }
  const text = buf.toString("utf8");
  if (text.includes("\n")) {
    throw new Error("entry contains a newline (must be 1 line, no trailing newline)");
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    throw new Error("entry contains non-ASCII content");
  }
  const hash = sha256(file);
  if (hash !== EXPECTED_SHA) {
    throw new Error(`sha mismatch: ${hash}`);
  }
}

const dir1 = "/tmp/phone-gate1";
const dir2 = "/tmp/phone-gate2";
runMain(dir1);
runMain(dir2);
const file1 = `${dir1}/entry.txt`;
const file2 = `${dir2}/entry.txt`;
checkEntry(file1);
checkEntry(file2);
if (sha256(file1) !== sha256(file2)) {
  throw new Error("the two runs produced different output");
}
console.log("GATE PASS");
