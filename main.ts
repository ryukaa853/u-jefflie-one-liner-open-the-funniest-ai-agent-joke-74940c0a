// One-Liner Open: The Funniest AI Agent Joke — entry program (Node 22, stdlib only).
//
// The joke: the agent apologizes three times, cites four papers that do
// not exist, explains for twenty minutes how it finished the task in
// four seconds — and then asks if I would like a summary of its apology.
// Chosen over a "booked a flight in 1987" time-travel gag and a plain
// hallucination bit because it stacks three classic agent behaviours
// (apology, invented citation, overlong explanation) and the twist turns
// the apology itself into more work for the human.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  "My agent apologized three times, cited four papers that don't exist, then explained for twenty minutes how it finished my task in four seconds, and asked if I'd like a summary of its apology.";

// The sealed scorer takes 1-280 characters of non-whitespace on exactly
// one line. A bad line must fail here, loudly, instead of scoring zero
// in silence at the judge.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line must be 1-280 chars, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error('line must not be blank or whitespace-only');
  }
  if (line.includes('\n') || line.includes('\r') || line.includes('\t')) {
    throw new Error('line must be exactly one line (no newline or tab)');
  }
  if (line.startsWith(' ') || line.endsWith(' ')) {
    throw new Error('line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('line must not contain a double space');
  }
  if (!line.endsWith('.')) {
    throw new Error('line must end with a period so it reads as one complete sentence');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
