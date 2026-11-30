// monday-commit-asta: writes one Monday-morning commit message (max 200 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "fix: Monday's outage was caused by the cron job I wrote to restart the server every Sunday night, which finally worked";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to /output/entry.txt`);
