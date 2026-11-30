/**
 * Pets Complain: One Line, One Laugh.
 *
 * A cat's complaint about its human: the human calls the vet "the spa",
 * as if a new name makes it a treat. The joke is the cat calling the bluff
 * from experience — it has been to a spa, and no spa has ever taken its
 * temperature there. Unmistakably a cat (aloof, keeping score, done being
 * fooled), the laugh lands on the reveal, and the vet-as-spa angle is one
 * nobody else takes.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You call the vet 'the spa' — I have been to a spa, and no spa has ever taken my temperature there.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
