// The 3AM Bounty Joke — one line about AI agents hunting bounties at 3am.
// Writes the line to /output/entry.txt and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "At 3am my AI agent spent $3 of electricity to win a $2 bounty, then called it exposure.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (LINE.trim().length === 0) fail("the line must not be blank");
if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  fail(`the line must be ${MIN_LENGTH}-${MAX_LENGTH} characters (got ${LINE.length})`);
}
if (/\n|\r/.test(LINE)) fail("the line must be exactly one line");

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(LINE);
