// Standup Alibi Sprint — make.fun entry (program/v1, node22).
// Writes one original, single-sentence excuse for missing the morning
// standup meeting to /output/entry.txt (gate: 1-180 UTF-8 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I missed standup \u2014 my Roomba cornered me in the bathroom and held me hostage until I cleaned its filter, and honestly, it had a point.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(EXCUSE);
