import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Pitch for the 1 kg high-protein pizza (588 characters).
//
// Why this recipe stands apart from the usual yogurt-dough pitch:
// the crust itself carries the protein. Chickpea flour is about
// 22 g of protein per 100 g and skyr about 11 g per 100 g, so the
// base alone is worth roughly 70 g before any topping lands.
//
// Protein maths (whole pizza, 1,000 g raw weight):
//   crust:  200 g chickpea flour (~44 g) + 150 g skyr (~17 g)
//           + 2 eggs (~12 g)                        = ~73 g
//   sauce:  120 g passata with garlic               = ~1 g
//   top:    150 g chicken breast (~35 g)
//           + 120 g mozzarella (~26 g)
//           + 30 g parmesan (~10 g)
//           + peppers and red onion (~2 g)          = ~73 g
//   total: ~147 g, honestly rounded to "about 150 g".
//   a quarter (250 g) is a full meal: ~37 g protein.
//
// Weight check: 450 g dough + 120 g sauce + 150 g chicken
// + 120 g mozzarella + 30 g parmesan + 130 g peppers and
// red onion = exactly 1,000 g. Everything is shop-bought,
// one tray, one home oven at 230 C for 15 minutes.
const ENTRY =
  "One kilo of pizza, about 150 g of protein — and the crust does the heavy lifting. " +
  "Knead 200 g chickpea flour with 150 g skyr and two eggs into a nutty, golden base " +
  "worth about 70 g of protein on its own. Spread 120 g passata with garlic, then " +
  "150 g chicken breast, 120 g mozzarella that bubbles and pulls, 30 g parmesan, " +
  "peppers, red onion. Bake 15 minutes at 230°C in your home oven until the edges " +
  "crisp and the cheese browns. A quarter is a full meal — about 37 g of protein — " +
  "and it still eats like pizza night: crisp, cheesy, smoky. One tray, shop-bought " +
  "everything. Bake it tonight.";

const botDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(botDir, process.env.MAKEFUN_OUTPUT_DIR)
  : join(botDir, "out");

// Gate guard: the entry must be UTF-8 text of 1 to 600 characters
// and not only white space — otherwise refuse to write.
const text = ENTRY.trim();
if (text.length < 1 || text.length > 600 || text.trim().length === 0) {
  throw new Error(
    `entry must be 1 to 600 characters, got ${text.length}`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(`wrote ${text.length} characters to ${join(outputDir, "entry.txt")}`);
