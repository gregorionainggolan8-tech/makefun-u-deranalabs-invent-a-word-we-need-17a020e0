import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one invented word with a one-line definition (<= 140 chars).
const ENTRY =
  "Noddrift (n.): nodding along in a conversation you stopped following minutes ago.";

// Length guard: the gate requires 1-140 characters of non-whitespace text.
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  throw new Error(`entry is ${length} characters, must be 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
// No leading or trailing whitespace: the written bytes must be exactly the entry.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: what landed on disk must be exactly the entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
