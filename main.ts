// monday-commit-asta: writes one Monday-morning commit message (max 200 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the fix itself is the bug — a Sunday-night restart cron that
// finally fired and took production down on Monday morning.
const prefix = "fix: ";
const body =
  "Monday's outage was caused by the cron job I wrote to restart the server every Sunday night, which finally worked";
const entry = prefix + body;

// Gate: the entry must stay a single sentence within 1–200 characters.
if ([...entry].length > 200) throw new Error("entry exceeds 200 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to /output/entry.txt`);
