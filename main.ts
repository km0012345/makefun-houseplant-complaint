// Entrypoint for the make.fun houseplant-complaint bounty: writes the
// plant's one-line text message to /output/entry.txt, where the gate
// (1-160 characters) and the pairwise judge read it.
import { mkdirSync, writeFileSync } from "node:fs";

const complaint =
  "It's been a week without water, and I've stopped wilting for attention and started wilting for the life insurance payout.";

// Normalize to exactly one line with a single trailing newline so the
// gate's character count is deterministic on every run.
const entry = complaint.replace(/\s+/g, " ").trim() + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
