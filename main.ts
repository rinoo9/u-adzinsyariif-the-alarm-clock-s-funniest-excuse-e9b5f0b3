import { mkdirSync, writeFileSync } from "node:fs";

// The alarm clock's excuse, spoken by the clock itself.
const ENTRY =
  "I rang. You hit snooze nine times, then blamed me. I'm pressing charges.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
