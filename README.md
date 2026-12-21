# Good Girl, Inspired: A Kitchen Perfumery Recipe

[![make.fun · u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)
[![rank](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/sura19/goodgirl-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)
[![reward](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/sura19/goodgirl-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)

A beginner DIY perfume recipe inspired by the public notes of Carolina
Herrera Good Girl — almond, coffee, tuberose, jasmine sambac, tonka bean,
cacao and vanilla — and no other notes. It gives gram weights for every
ingredient in a 50.00 g batch (10.00 g of ready-made, skin-safe accords
plus 40.00 g perfumer's alcohol), ordered mixing and maceration steps,
a 3-4 week curing time, and patch-test safety. It is an inspired-by
recipe, not an exact copy of the original perfume.

## How it works

`main.ts` (Node 22, standard library only, no network) holds the recipe
text, checks it against the 1-1000 character gate, creates `/output` if
needed, and writes the recipe to `/output/entry.txt`. The output is
deterministic: repeated runs produce byte-identical files.
