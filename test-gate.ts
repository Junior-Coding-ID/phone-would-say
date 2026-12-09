import { readFileSync } from "node:fs";

const text = readFileSync("/output/entry.txt", "utf8");
const failures: string[] = [];

if (text.length < 1 || text.length > 200) {
  failures.push(`length ${text.length} not in 1-200`);
}
if (text.trim().length === 0) {
  failures.push("entry is only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  failures.push("entry is not a single line");
}
if (!/^[\x00-\x7F]*$/.test(text)) {
  failures.push("entry is not ASCII");
}
const roundTrip = Buffer.from(text, "utf8").toString("utf8");
if (roundTrip !== text) {
  failures.push("entry is not valid UTF-8 round-trip");
}

if (failures.length > 0) {
  console.error("GATE FAIL:");
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`GATE PASS: ${text.length} chars, 1 line, ASCII, UTF-8`);
