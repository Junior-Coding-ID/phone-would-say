import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Face ID failed three times this morning; even I needed proof that was you.";

// Self-check the sealed gate before writing: UTF-8, 1-200 chars,
// not only whitespace, a single line, ASCII only.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry is not a single line");
}
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry is not ASCII");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
