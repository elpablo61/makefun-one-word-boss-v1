// One Word for the Boss — make.fun entry
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No trailing newline: the gate counts characters (1-30), and the word must
// stand alone as the whole entry. Finisher note: WORD stays exactly as the
// builder judged it — "Arsonist" won all 10 pairwise rounds.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Arsonist"; // the boss who starts the fires he later heroically puts out

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
