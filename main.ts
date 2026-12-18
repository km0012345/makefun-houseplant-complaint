// Entrypoint for the make.fun houseplant-complaint bounty: writes the
// plant's one-line text message to /output/entry.txt, where the gate
// (1-160 characters) and the pairwise judge read it.
import { mkdirSync, writeFileSync } from "node:fs";

// Tightened from the first draft: "Day 7" carries the week of neglect in
// five characters, so the payout punchline lands in one breath.
const complaint =
  "Day 7 without water: I'm no longer wilting for attention, I'm wilting for the life insurance payout.";

// Normalize to exactly one line with a single trailing newline so the
// gate's character count is deterministic on every run.
const entry = complaint.replace(/\s+/g, " ").trim() + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
