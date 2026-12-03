// Late Again: Funniest One-Line Excuse — entry program.
//
// One line, the excuse you give your boss for turning up late.
// The joke is the premise: the bed fought the alarm clock in
// court, and the hearing ran into the morning. Writes the line
// to /output/entry.txt. Node 22, no dependencies, no network;
// run it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE: string =
  "Traffic was fine — the problem was my bed filed a formal appeal against my alarm clock this morning, and I had to stay for the hearing.";

const LOWER_BOUND = 1;
const UPPER_BOUND = 159;

function validate(text: string): string | null {
  if (text.length === 0) return "excuse is empty";
  if (text.length < LOWER_BOUND || text.length > UPPER_BOUND) {
    return `excuse is ${text.length} chars, limit is ${LOWER_BOUND}-${UPPER_BOUND}`;
  }
  if (text !== text.trim()) return "excuse starts or ends with whitespace";
  if (text.includes("\n") || text.includes("\r") || text.includes("\t")) {
    return "excuse must be a single line";
  }
  return null;
}

const problem = validate(EXCUSE);
if (problem !== null) {
  console.error(`error: ${problem}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, { encoding: "utf8" });
console.log(`wrote ${EXCUSE.length}-char excuse to /output/entry.txt`);
