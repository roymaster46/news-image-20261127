// The World in One Day — Friday 27 November 2026 (v3).
// The entry is a single finished image, entry.png, drawn by a Python/PIL
// renderer. This program only copies it into the output directory, so the
// run is byte-for-byte deterministic: the same input always yields the
// same output file.
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory if it does not exist yet. /output is a
// mount point in the grader, so it must never be removed itself.
mkdirSync(outDir, { recursive: true });

// Clear only the entries inside the output directory, never the
// directory itself (removing the mount point fails with EACCES).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const src = new URL("./entry.png", import.meta.url);
const dest = join(outDir, "entry.png");
if (!existsSync(src)) {
  throw new Error("entry.png is missing next to main.ts");
}
copyFileSync(src, dest);
// The copy must be exact: same byte count in, same byte count out.
// If this ever trips, the run is not deterministic and must fail loudly.
const inBytes = statSync(src).size;
const outBytes = statSync(dest).size;
if (inBytes !== outBytes) {
  throw new Error(`entry.png copy mismatch: ${inBytes} bytes in, ${outBytes} bytes out`);
}
console.log(`entry.png -> ${dest} (${outBytes} bytes)`);
