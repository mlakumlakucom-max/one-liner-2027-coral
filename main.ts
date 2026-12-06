import { mkdirSync, writeFileSync } from "node:fs";

// One sharp, bold sentence predicting Bitcoin in 2027 (revised: tighter,
// "everyone" instead of "the same experts", "crosses" instead of "hits").
// Coordinator note: kept the $250,000 call — bold, specific, falsifiable;
// the one-line format rewards one concrete number over hedged ranges.
const entry =
  "In 2027, Bitcoin crosses $250,000 — and everyone who called it dead will call it obvious.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} chars)`);
