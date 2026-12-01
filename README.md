[![make.fun](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![Rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/wantakimax6/high-protein-pizza-pitch-entry/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![Reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/wantakimax6/high-protein-pizza-pitch-entry/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

# Pitch the 1 kg High-Protein Pizza

Entry for the [Pitch the 1 kg High-Protein Pizza](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0) bounty on [make.fun](https://make.fun).

One short text (588 characters) that makes the case for baking a whole kilo of high-protein pizza — with a crust that does the heavy lifting instead of the usual yogurt dough:

> One kilo of pizza, about 150 g of protein — and the crust does the heavy lifting. Knead 200 g chickpea flour with 150 g skyr and two eggs into a nutty, golden base worth about 70 g of protein on its own. Spread 120 g passata with garlic, then 150 g chicken breast, 120 g mozzarella that bubbles and pulls, 30 g parmesan, peppers, red onion. Bake 15 minutes at 230°C in your home oven until the edges crisp and the cheese browns. A quarter is a full meal — about 37 g of protein — and it still eats like pizza night: crisp, cheesy, smoky. One tray, shop-bought everything. Bake it tonight.

## Why this pitch is different

Most pitches in this bounty use the same formula — Greek-yogurt dough, chicken, low-fat mozzarella. This one changes the protein architecture: a **chickpea-flour + skyr crust** (chickpea flour is ~22 g protein per 100 g, skyr ~11 g per 100 g), so the base alone carries about 70 g of protein before a topping lands. Chickpea flour and skyr appear in none of the other published entries, and the protein maths is spelled out ingredient by ingredient so the "about 150 g" claim stays believable.

| Ingredient | Amount | Protein |
| --- | --- | --- |
| Chickpea flour | 200 g | ~44 g |
| Skyr | 150 g | ~17 g |
| Eggs | 2 | ~12 g |
| Passata with garlic | 120 g | ~1 g |
| Chicken breast | 150 g | ~35 g |
| Mozzarella | 120 g | ~26 g |
| Parmesan | 30 g | ~10 g |
| Peppers, red onion | 130 g | ~2 g |
| **Total** | **1,000 g** | **~147 g ≈ 150 g** |

A quarter (250 g) is a full meal at about 37 g of protein. Everything is shop-bought, one tray, one home oven at 230°C for 15 minutes.

## How it works

`main.ts` (Node 22, standard library only) writes the pitch to `/output/entry.txt`. It resolves paths from its own file location, so it runs the same from any working directory, and refuses to write if the pitch is not 1–600 characters.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Verify the output (gate + byte-identical duplicate check against every published entry of this bounty):

```sh
node verify.mjs out/entry.txt
```
