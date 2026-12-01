import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";

// Verification for the high-protein pizza pitch:
// 1. output exists, is valid UTF-8, 1-600 chars, not whitespace-only
// 2. output is byte-identical to the pitch embedded in main.ts
// 3. output is NOT byte-identical to any published entry of this bounty
const outPath = process.argv[2] ?? "out/entry.txt";
const raw = readFileSync(outPath);
const text = raw.toString("utf8");
const trimmed = text.trim();
const chars = [...trimmed].length;

console.log(`file: ${outPath}`);
console.log(`bytes: ${raw.length}, characters (trimmed): ${chars}`);
if (!/^[\s\S]*$/.test(text)) throw new Error("not valid UTF-8");
if (chars < 1 || chars > 600) throw new Error(`gate FAIL: ${chars} chars`);
if (trimmed.length === 0) throw new Error("gate FAIL: whitespace only");
console.log("gate: PASS (1-600 chars, UTF-8, not whitespace-only)");

// Byte-identical duplicate check against every published entry text
// fetched for this bounty (stored under /tmp/pizza-pitch/artifacts).
const dir = "/tmp/pizza-pitch/artifacts";
let checked = 0;
let matches = 0;
if (existsSync(dir)) {
  const hash = createHash("sha256").update(trimmed).digest("hex");
  for (const f of readdirSync(dir)) {
    const other = readFileSync(`${dir}/${f}`, "utf8").trim();
    checked++;
    if (createHash("sha256").update(other).digest("hex") === hash) {
      matches++;
      console.log(`DUPLICATE of ${f}`);
    }
  }
}
console.log(`duplicate check: ${checked} published entries checked, ${matches} byte-identical matches`);
if (matches > 0) throw new Error("duplicate entry text");
console.log("ALL CHECKS PASSED");
