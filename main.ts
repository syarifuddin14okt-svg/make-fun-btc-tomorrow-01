// BTC Tomorrow: Sharpest Price Call Wins
// Revision: anchored the call to named levels from the actual tape —
// $49,300 resistance above, $46,390 weekly close defended,
// $45,800 close kills it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 400;

const entry =
  "BTC rises tomorrow toward $49,300 resistance as short covering extends the rebound from the $40,800 weekend capitulation low, with spot buyers defending the $46,390 weekly close. Invalidation: a daily close below $45,800 kills the call.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be empty");
  }
  if (text.includes("\n")) {
    throw new Error("entry.txt must be a single line");
  }
  if (text.length > LIMIT) {
    throw new Error(`entry.txt is ${text.length} characters; limit is ${LIMIT}`);
  }
}

validate(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length}/${LIMIT} characters) to ${outputDir}`);
