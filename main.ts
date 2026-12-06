// Entry for the make.fun bounty "One Emoji for the Market Today".
// Dated Sunday 6 December 2026, when the weekend tape turned ugly:
// bitcoin fell roughly 5% in 24 hours, ether about 6%, and the
// fear-and-greed reading collapsed to 8, deep in extreme fear.
// A bleeding market gets a bleeding emoji — one drop, no commentary.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🩸";

// The brief allows exactly one emoji: no words, no punctuation,
// and no trailing newline sneaking in as a second character.
if ([...EMOJI].length !== 1) {
  throw new Error("Entry must be exactly one emoji.");
}

for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", EMOJI, "utf8");
  } catch {}
}
