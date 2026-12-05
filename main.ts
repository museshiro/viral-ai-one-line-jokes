import { mkdirSync, writeFileSync } from "node:fs";

// Viral AI One-Line Jokes — one original one-line joke about AI,
// written as plain text to /output/entry.txt (max 280 chars, one line).
const JOKE =
  "The AI hallucinated a citation so convincing the journal it invented invited me to peer-review it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
