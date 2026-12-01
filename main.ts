import { mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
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

// The bounty gate: the entry must be UTF-8 text of 1 to 600
// characters, not only white space. Length is counted in Unicode
// code points (not UTF-16 code units), so it matches the grader's
// count even for characters outside the BMP.
const MIN_LENGTH = 1;
const MAX_LENGTH = 600;

// Control characters other than tab are never valid in a one-line
// pitch, and neither are embedded line breaks: the entry is a
// single paragraph, so a newline inside it would break the format.
const FORBIDDEN_PATTERN = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\n\r]/;

/**
 * Validate a candidate entry against the bounty gate and return
 * the exact text that may be written out.
 *
 * @throws {Error} with a specific reason when the text is invalid.
 */
function validateEntry(candidate: string): string {
  if (typeof candidate !== "string") {
    throw new Error(`entry must be a string, got ${typeof candidate}`);
  }
  const text = candidate.trim();
  if (text.length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (FORBIDDEN_PATTERN.test(text)) {
    throw new Error(
      "entry must be a single line without control characters or line breaks",
    );
  }
  // Count code points so astral-plane characters count as one.
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH} to ${MAX_LENGTH} characters, got ${length}`,
    );
  }
  // The pitch must survive a round trip unchanged: no leading or
  // trailing whitespace may sneak back in after trimming.
  if (text !== candidate.trim()) {
    throw new Error("entry changed during normalisation");
  }
  return text;
}

/**
 * Resolve the output directory. MAKEFUN_OUTPUT_DIR may be absolute
 * or relative to this file; an empty value falls back to `out/`.
 * A value containing a NUL byte or resolving to the filesystem root
 * is rejected rather than written to blindly.
 */
function resolveOutputDir(): string {
  const botDir = dirname(fileURLToPath(import.meta.url));
  const raw = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (!raw) {
    return join(botDir, "out");
  }
  if (raw.includes("\0")) {
    throw new Error("MAKEFUN_OUTPUT_DIR must not contain NUL bytes");
  }
  const resolved = resolve(botDir, raw);
  if (resolved === resolve("/")) {
    throw new Error("MAKEFUN_OUTPUT_DIR must not be the filesystem root");
  }
  return resolved;
}

/**
 * Write the entry atomically: write to a temporary file in the same
 * directory, then rename it into place, so a failed run never leaves
 * a half-written entry.txt behind.
 */
function writeEntryAtomic(outputDir: string, text: string): string {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  const temp = join(outputDir, `.entry.txt.${process.pid}.tmp`);
  try {
    writeFileSync(temp, text + "\n", "utf8");
    renameSync(temp, target);
  } catch (error) {
    rmSync(temp, { force: true });
    throw error;
  }
  return target;
}

function main(): void {
  const text = validateEntry(ENTRY);
  const outputDir = resolveOutputDir();
  const target = writeEntryAtomic(outputDir, text);
  console.log(`wrote ${[...text].length} characters to ${target}`);
}

try {
  main();
} catch (error) {
  console.error(
    `error: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
}
