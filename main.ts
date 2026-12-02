// make.fun "The Houseplant's Complaint, One Line" entry (Node 22, standard
// library only). One line, at most 140 characters and 20 words: a text
// message a houseplant sends its owner after a week without water.
// The voice is a dry, deadpan accusation, not a cute plea: the plant states
// the damage (curling leaves, dust-dry soil) and the indignity it has been
// reduced to — licking condensation off the window like a stray — then lands
// its strongest word, Thirsty, at the very end, where the brief wants it.
// No photosynthesis joke, no drama-queen gag, no "water me" cliché: the
// complaint is told from the plant's side, through leaves, soil and thirst.
// Deterministic, no network: the line below is a constant, and the program
// writes exactly those bytes to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR)
// on every run, with no trailing newline so the character count is exact.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Day seven. My leaves are curling, my soil is dust, and I've started licking condensation off the window. Thirsty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
