import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, split at its turn: the setup (being saved for later)
// and the reversal (the slice saving itself). Keeping the two halves
// separate makes the turn visible and the wording easy to adjust.
const SETUP = "They saved me for later — so later, I saved myself:";
const PAYOFF =
  "when the lid lifted, I was already riding out on the dog's nose.";

// Join the halves with exactly one space, trimming any stray
// whitespace at the join so the output is a single clean line.
function entryLine(): string {
  const halves = [SETUP, PAYOFF].map((half) => half.trim());
  return halves.filter((half) => half.length > 0).join(" ");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine(), "utf8");
