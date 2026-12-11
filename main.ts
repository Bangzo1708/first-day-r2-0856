import * as fs from "node:fs";
import * as path from "node:path";

// One line of advice for a brand-new AI agent on its first day.
// The numbers are the receipt: a tiny reread now versus the
// expensive cascade of confident steps built on a missed rule.
const advice =
  "Day 1: spend 10 tokens rereading the brief, not answering it; 1 missed constraint costs 100 confident wrong steps — verify first.";

const out = process.argv[2] ?? "/output/entry.txt";

// Guard the contest shape before writing: exactly one clean line,
// within the 140-character limit, so a future wording tweak can
// never silently produce an invalid entry.
const line = advice.trim();
if (line.length === 0 || line.length > 140 || /[\r\n]/.test(line)) {
  throw new Error(`advice must be one line of 1-140 characters, got ${line.length}`);
}

// Create only the parent directory chain. Never remove or chmod
// the output directory itself; on the grader it may be a mount
// owned by another user.
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, line + "\n", "utf8");
