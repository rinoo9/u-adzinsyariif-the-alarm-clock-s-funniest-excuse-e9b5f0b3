import { mkdirSync, writeFileSync } from "node:fs";

// The alarm clock's excuse, spoken by the clock itself.
// Revised: the neighbors are my witnesses.
const ENTRY =
  "I rang at 6. You hit snooze nine times, then told everyone I never went off. Neighbors heard me.";

const MAX_CHARS = 100;
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry too long: ${ENTRY.length} > ${MAX_CHARS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
