// SPDX-License-Identifier: MIT
// Rename the Planet — one line written to /output/entry.txt.
// Draft entry (version A): Jupiter as "The Teenager". The Great Red
// Spot is a storm wider than Earth that has raged for 300+ years, so
// the name is earned by a spot that never goes away.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const entry =
  "Jupiter is now 'The Teenager': it has had the same giant spot for 300 years and still will not cover it up.";

function problems(line: string): string[] {
  const found: string[] = [];
  const size = [...line].length;
  if (size < 1 || size > LIMIT) found.push(`length ${size} outside 1-${LIMIT}`);
  if (/[\r\n]/.test(line)) found.push("must be one line");
  if (line.trim() !== line) found.push("leading or trailing whitespace");
  if (!/\S/.test(line)) found.push("blank entry");
  return found;
}

const faults = problems(entry);
if (faults.length > 0) throw new Error(`invalid entry: ${faults.join("; ")}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, entry, "utf8");
chmodSync(target, 0o644);

const back = readFileSync(target, "utf8");
if (back !== entry) throw new Error("entry.txt round-trip mismatch");
