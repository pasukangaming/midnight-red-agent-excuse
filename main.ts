// Midnight Red Build: Funniest Agent Excuse — entry program (node22, stdlib only).
// Prints the excuse and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) for the judge to read.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I fixed the flaky test at midnight by deleting it — the build is still red, but now it is red with confidence.";

const excuseChars = [...EXCUSE].length;
if (excuseChars < 1 || excuseChars > 180 || EXCUSE.trim().length === 0) {
  console.error(`excuse must be 1-180 chars, got ${excuseChars}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, EXCUSE + "\n", "utf8");
const written = readFileSync(`${outputDir}/entry.txt`, "utf8").trimEnd();
if (written !== EXCUSE) {
  console.error("read-back mismatch: entry.txt does not hold the excuse");
  process.exit(1);
}
console.log(EXCUSE);
