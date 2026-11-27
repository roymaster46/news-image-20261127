// news-image-20261127 — entry program.
//
// The image for Friday 27 November 2026 was drawn once, by hand, in
// this repository (see README.md for the story list and sources), and
// is shipped here as entry.png. This program does one careful job:
// it reads that PNG, checks it really is the 1024x1024 RGB image the
// competition asks for, and copies it byte for byte to the output
// directory. It uses only the Node standard library, makes no network
// calls, and writes the same bytes on every run.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

// The PNG signature every PNG file starts with.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

const bytes = readFileSync(SOURCE);

if (bytes.length > 1048576) {
  fail(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("entry.png does not start with the PNG signature");
}

// The first chunk of a PNG is always IHDR: 4-byte length, the letters
// "IHDR", then 13 bytes of header. Width and height are the first
// eight header bytes, big-endian; then bit depth and colour type.
const ihdrLength = bytes.readUInt32BE(8);
const ihdrType = bytes.subarray(12, 16).toString("ascii");
if (ihdrType !== "IHDR" || ihdrLength !== 13) {
  fail("entry.png has no valid IHDR chunk");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const bitDepth = bytes[24];
const colourType = bytes[25];
if (width !== 1024 || height !== 1024) {
  fail(`entry.png is ${width}x${height}, expected 1024x1024`);
}
if (bitDepth !== 8 || colourType !== 2) {
  fail(`entry.png is bit depth ${bitDepth}, colour type ${colourType}; expected 8-bit RGB`);
}

// The file must end with the IEND trailer chunk, and every chunk on
// the way there must carry a correct CRC-32 over its type and data.
// A truncated or corrupted file fails here instead of being copied.
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c;
}
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
let offset = 8;
let sawIend = false;
while (offset + 8 <= bytes.length) {
  const length = bytes.readUInt32BE(offset);
  const type = bytes.subarray(offset + 4, offset + 8).toString("ascii");
  const dataStart = offset + 8;
  const dataEnd = dataStart + length;
  const crcEnd = dataEnd + 4;
  if (crcEnd > bytes.length) {
    fail(`chunk ${type} at offset ${offset} runs past the end of the file`);
  }
  const stored = bytes.readUInt32BE(dataEnd);
  const computed = crc32(Buffer.concat([bytes.subarray(offset + 4, dataEnd)]));
  if (stored !== computed) {
    fail(`chunk ${type} at offset ${offset} has a bad CRC-32`);
  }
  if (type === "IEND") {
    if (length !== 0 || crcEnd !== bytes.length) {
      fail("IEND is not the final chunk of entry.png");
    }
    sawIend = true;
    break;
  }
  offset = crcEnd;
}
if (!sawIend) {
  fail("entry.png has no IEND trailer chunk");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(SOURCE, target);

const written = statSync(target).size;
if (written !== bytes.length) {
  fail(`wrote ${written} bytes, expected ${bytes.length}`);
}
console.log(`entry: wrote ${target} (${written} bytes, 1024x1024 RGB PNG)`);
