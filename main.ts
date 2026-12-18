// Cat's Out-of-Office
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
// The line: a cat's out-of-office auto-reply while its human is on vacation.
// The joke is one visual scene — the cat is reading the household note that
// bans it from the counter, from the counter. Screened from 320 candidate
// lines (80 angles x 4 frames) against the judge's brief: on-topic,
// genuinely funny, sounds like a cat, lands quickly, fresh rather than stock.
// Runner-up was a corporate triad ending "received, reviewed, and sat on";
// this scene won on freshness and its last-two-words payoff.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Auto-reply: my human is on vacation, and I am reading the note 'do not let the cat on the counter' from the counter.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-200 gate`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(`wrote ${line.length}-character out-of-office reply to ${outputDir}/entry.txt`);
