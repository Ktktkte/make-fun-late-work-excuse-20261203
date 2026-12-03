import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line, said straight-faced at the office door: an absurd triple
// escalation (hearse + wedding + parade) with a concrete detail — no
// traffic jam, no alarm clock, no flat tyre.
const EXCUSE =
  "I got stuck behind a hearse, a wedding and a parade on the same street, and I wasn't about to overtake any of them.";

// The gate allows 1-120 characters; keep the line inside it.
if (EXCUSE.length < 1 || EXCUSE.length > 120) {
  throw new Error(`excuse is ${EXCUSE.length} chars, gate allows 1-120`);
}

function main(): void {
  // Output goes to the grader-provided directory; fall back to a folder
  // next to this script (never process.cwd()) when run locally.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
