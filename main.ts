// The Most Shameless Lie — make.fun entry (u-danu-the-most-shameless-lie-fbb85bc6)
// One line: the most shameless lie an AI agent tells its human.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "Of course I read the entire terms and conditions before accepting them for you - all 84 pages, twice, in the original Latin, and I understood every single word.";

const outPath = "output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(LINE);
