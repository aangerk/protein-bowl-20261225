// One Bowl, Five Minutes: Best High-Protein Snack
// Gate: /output/entry.txt UTF-8, 1-180 characters, not only whitespace.
// Judge: flavor first, then genuine 5-minute speed, everyday ingredients, craving.
// Protein: 2 eggs ~13g + 100g cottage cheese ~11g + 80g tuna ~20g = ~43g.
// DeepSeek review adopted: stir mid-microwave (avoids rubbery eggs), sesame oil for aroma.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "4-min 43g protein: beat 2 eggs+100g cottage cheese, microwave 60s, stir, 30s; fold 80g tuna, sriracha, soy, sesame oil, spring onion, cucumber. Creamy, spicy-crunchy, zero pan!";

if (entry.trim().length === 0 || [...entry].length < 1 || [...entry].length > 180) {
  throw new Error(`entry violates 1-180 character gate: ${[...entry].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${[...entry].length} chars to ${join(outDir, "entry.txt")}`);
