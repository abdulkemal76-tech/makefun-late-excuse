import { mkdirSync, writeFileSync } from "node:fs";

// The funniest late excuse, one sentence: a state funeral for a goldfish.
// Twelve cars, a full police escort — and nobody would overtake.
const LINE =
  "I got stuck behind a funeral procession for a goldfish — twelve cars, full police escort, and nobody would overtake.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space, and a single sentence. Fail loudly instead of
// shipping an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-199 gate`);
}
if ((LINE.match(/\./g) ?? []).length > 1) {
  throw new Error("entry must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt:`);
console.log(LINE);
