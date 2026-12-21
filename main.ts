// Good Girl, Inspired: A Kitchen Perfumery Recipe
// Writes one beginner DIY perfume recipe (at most 1000 characters)
// to /output/entry.txt. Node standard library only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Good Girl, Inspired: Kitchen Perfumery (50 g batch)",
  "Use ready-made, skin-safe accords for each note; do not distil your own. Check each supplier's IFRA skin limit (especially tonka bean and almond); use less if lower.",
  "Bright floral heart: tuberose accord 2.50 g, jasmine sambac accord 2.25 g.",
  "Coffee-cacao middle: coffee accord 1.00 g, cacao accord 0.75 g.",
  "Sweet base: almond accord 1.00 g, tonka bean accord 0.75 g, vanilla accord 1.75 g.",
  "Carrier: perfumer's alcohol 40.00 g. Total: 50.00 g (10.00 g accords + 40.00 g alcohol).",
  "1) Weigh on a 0.1 g kitchen scale into a clean glass bottle, wearing gloves, far from flames or heat. Add base, then middle, then heart accords; top up with alcohol.",
  "2) Cap, shake gently 1 minute; label the date. Macerate 3-4 weeks in a cool dark place, shaking every few days.",
  "3) Patch test: dab inside one elbow, wait 24 hours, and stop if redness, itching or burning appears. Keep off broken skin and out of eyes. Inspired-by only, not an exact copy.",
];

const recipe = lines.join("\n") + "\n";

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${recipe.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
