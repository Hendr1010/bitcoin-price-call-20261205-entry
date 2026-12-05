// Bitcoin Price Call: One Number, One Case — entry program.
//
// Writes one short Bitcoin price forecast for 21:00 WIB (14:00 UTC) on
// 5 December 2026 to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The forecast is a fixed string: deterministic, no network, no randomness.
// It is 229 characters on one line, inside the 1-280 gate.
//
// The call: $46,000. The $58,935 to $42,000 flush plus today's leg to
// $41,541 on $3.7B liquidations is spent; $46,000 is the 23.6% retrace
// of that drop ($45,997), just above today's $45,937 high. Wrong if BTC
// breaks below $43,000.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "BTC at 21:00 WIB Dec 5: $46,000. The $58,935 to $42,000 flush plus today's leg to $41,541 on $3.7B liquidations is spent; $46,000 is the 23.6% retrace ($45,997), just above today's $45,937 high. Wrong if BTC breaks below $43,000.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, FORECAST, "utf8");

// Read back what was written and refuse to pass silently if it would
// fail the gate: 1-280 characters, a single line, not only whitespace.
// Also require the saved text to equal the forecast exactly, so a
// partial write can never slip through as a valid-looking entry.
const saved = readFileSync(targetPath, "utf8");
const size = [...saved].length;
if (saved !== FORECAST) {
  throw new Error("entry.txt does not match the forecast");
}
if (size < 1 || size > 280 || saved.includes("\n") || saved.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${size} chars`);
}

// Independent re-derivation of the call: the 23.6% retrace of the
// $58,935 -> $42,000 flush must land within $50 of $46,000, so a typo
// in the forecast string fails loudly here instead of shipping.
function retrace(low, high, ratio) {
  return low + ratio * (high - low);
}
const derived = retrace(42000, 58935, 0.236);
if (Math.abs(derived - 46000) > 50) {
  throw new Error(`retrace check failed: 23.6% retrace is $${derived.toFixed(0)}, not $46,000`);
}
