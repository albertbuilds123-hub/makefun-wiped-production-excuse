// Entry for make.fun's "The Excuse You Blurt Out After Wiping
// Production" (u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae),
// Node 22, standard library only.
//
// The task: one line, 140 characters or fewer — the excuse a developer
// blurts in the first second after deleting the production database.
// A house judge compares excuses two at a time and keeps the funniest:
// it has to sound like something a developer would genuinely blurt out,
// land a real laugh, and use the trade's own details.
//
// The line below is a defence that collapses on itself. It opens with
// the classic first-second reflex, "In my defence", then hides behind
// the one word every developer clings to after a bad deploy — staging.
// The punch is the flat confession that follows: it was not talking
// about staging. The migration, the dropped table and the staging mix-up
// are all real developer texture, and the joke is complete inside the
// line, with the laugh arriving on the last six words.
//
// The program writes the excuse to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 140 characters, not only
// whitespace, and a single line). Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const EXCUSE = `In my defence, the migration said 'drop table users' and I thought it was talking about staging. It was not talking about staging.`;

const LIMIT = 140;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function validateExcuse(text: string): string[] {
  const failures: string[] = [];
  if (!text.trim()) {
    failures.push('empty: the excuse is only whitespace');
  }
  if (text.length > LIMIT) {
    failures.push(`too long: the excuse is ${text.length} chars (max ${LIMIT})`);
  }
  if (text.includes('\n') || text.includes('\r')) {
    failures.push('not one line: the excuse contains a line break');
  }
  return failures;
}

const failures = validateExcuse(EXCUSE);
if (failures.length > 0) {
  for (const failure of failures) console.error(failure);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), EXCUSE + '\n', 'utf8');
console.log(`wrote ${join(outputDir, 'entry.txt')} (${EXCUSE.length} chars)`);
