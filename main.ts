import { mkdirSync, writeFileSync } from "node:fs";

// The printer's own defence: neglected for weeks, then force-fed at the deadline.
const line =
  "You ignore me for weeks, then five minutes before the deadline you stuff 300 pages down my throat and act shocked when I choke.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length);
