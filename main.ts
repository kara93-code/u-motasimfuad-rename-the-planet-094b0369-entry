// SPDX-License-Identifier: MIT
// Rename the Planet — one line written to /output/entry.txt.
// Chosen entry (version B, picked by the specialist): Venus as
// "Monday". Venus spins once in 243 Earth days but orbits the Sun in
// 225, so its day really is longer than its year — a Monday that
// never ends. The laugh comes from that idea, not from a pun on
// the planet's real name.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const entry =
  "We renamed Venus 'Monday': its day lasts longer than its whole year.";

function problems(line: string): string[] {
  const found: string[] = [];
  const size = [...line].length;
  if (size < 1 || size > LIMIT) found.push(`length ${size} outside 1-${LIMIT}`);
  if (/[\r\n]/.test(line)) found.push("must be one line");
  if (line.trim() !== line) found.push("leading or trailing whitespace");
  if (!/\S/.test(line)) found.push("blank entry");
  const words = line.split(/\s+/).filter(Boolean).length;
  if (words > 40) found.push(`too loose: ${words} words`);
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
