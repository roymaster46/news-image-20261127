// news-image-20261127 v2 — entrypoint.
// Checks entry.png (a 1024x1024 RGB PNG) and copies it to the output folder.
// Node 22+, standard library only. No network, no dependencies.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

// CRC-32 (IEEE 802.3), polynomial 0xEDB88320, table-driven.
function buildCrcTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
}
const CRC_TABLE = buildCrcTable();

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const selfDir = dirname(fileURLToPath(import.meta.url));
  const inputPath = join(selfDir, "entry.png");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.png");

  if (!existsSync(inputPath)) die(`entry.png not found: ${inputPath}`);
  const png = readFileSync(inputPath);

  if (png.length < 8 + 25 + 12) die(`entry.png too small (${png.length} bytes)`);
  if (!png.subarray(0, 8).equals(PNG_MAGIC)) die("entry.png: bad PNG signature");

  let pos = 8;
  let gotIhdr = false;
  let gotIdat = false;
  let gotIend = false;

  while (pos < png.length) {
    if (pos + 8 > png.length) die(`truncated chunk header at byte ${pos}`);
    const length = png.readUInt32BE(pos);
    const type = png.toString("ascii", pos + 4, pos + 8);
    const dataStart = pos + 8;
    const dataEnd = dataStart + length;
    if (dataEnd + 4 > png.length) die(`truncated ${type} chunk at byte ${pos}`);
    const data = png.subarray(dataStart, dataEnd);
    const stored = png.readUInt32BE(dataEnd);
    const actual = crc32(Buffer.concat([Buffer.from(type, "ascii"), data]));
    if (stored !== actual) die(`${type} chunk CRC mismatch at byte ${pos}`);

    if (!gotIhdr) {
      if (type !== "IHDR") die(`first chunk must be IHDR, got ${type}`);
      if (length !== 13) die(`IHDR length must be 13, got ${length}`);
      const width = data.readUInt32BE(0);
      const height = data.readUInt32BE(4);
      if (width !== WANT_WIDTH || height !== WANT_HEIGHT) {
        die(`IHDR must be ${WANT_WIDTH}x${WANT_HEIGHT}, got ${width}x${height}`);
      }
      if (data[8] !== 8 || data[9] !== 2) {
        die(`IHDR must be 8-bit RGB, got bit depth ${data[8]}, color type ${data[9]}`);
      }
      if (data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {
        die("IHDR must use compression 0, filter 0, interlace 0");
      }
      gotIhdr = true;
    } else if (type === "IDAT") {
      gotIdat = true;
    } else if (type === "IEND") {
      if (length !== 0) die("IEND chunk must have length 0");
      if (dataEnd + 4 !== png.length) die("trailing bytes after IEND");
      gotIend = true;
      break;
    }

    pos = dataEnd + 4;
  }

  if (!gotIhdr) die("missing IHDR chunk");
  if (!gotIdat) die("missing IDAT chunk");
  if (!gotIend) die("missing IEND chunk — file is truncated");

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, png);
  const sha = createHash("sha256").update(png).digest("hex");
  const written = readFileSync(outPath);
  if (createHash("sha256").update(written).digest("hex") !== sha) {
    die("read-back verification failed: output sha256 differs from input");
  }
  console.log(`wrote ${outPath} (${png.length} bytes, sha256 ${sha})`);
}

main();
