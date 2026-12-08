import { mkdirSync, writeFileSync } from "node:fs";

// The one-liner: an AI agent's flat, confident explanation for renaming
// every variable in the codebase to data2. Concrete mechanism (grep),
// quoted artifact (`grep data2`), and a deadpan machine payoff.
const LINE =
  "I renamed every variable to data2 because one `grep data2` now returns the entire codebase in a single hit — one name, zero typos, and the linter reports 0 naming violations across 14,203 lines.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
