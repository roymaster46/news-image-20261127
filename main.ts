// news-image-20261127 v2 — entrypoint
// Validates entry.png (1024x1024 RGB PNG) and copies it to the output dir.
// Node 22+ stdlib only. No network, no dependencies.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const EXPECTED_BIT_DEPTH = 8;
const EXPECTED_COLOR_TYPE = 2; // truecolor RGB

// CRC-32 (IEEE 802.3, polynomial 0xEDB88320).
const CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const inputPath = join(here, "entry.png");
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.png");

  if (!existsSync(inputPath)) {
    fail(`entry.png not found at ${inputPath}`);
  }
  const png = readFileSync(inputPath);

  if (png.length < PNG_SIGNATURE.length + 25 + 12) {
    fail(`entry.png too small (${png.length} bytes) to be a valid PNG`);
  }
  if (!png.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("entry.png has a bad PNG signature");
  }

  let offset = 8;
  let sawIhdr = false;
  let sawIdat = false;
  let sawIend = false;

  while (offset < png.length) {
    if (offset + 8 > png.length) {
      fail(`truncated chunk header at offset ${offset}`);
    }
    const length = png.readUInt32BE(offset);
    const type = png.toString("latin1", offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (dataEnd + 4 > png.length) {
      fail(`truncated ${type} chunk at offset ${offset}`);
    }
    const data = png.subarray(dataStart, dataEnd);
    const storedCrc = png.readUInt32BE(dataEnd);
    const computedCrc = crc32(Buffer.concat([Buffer.from(type, "latin1"), data]));
    if (storedCrc !== computedCrc) {
      fail(`${type} chunk CRC mismatch at offset ${offset}`);
    }

    if (!sawIhdr) {
      if (type !== "IHDR") {
        fail(`first chunk must be IHDR, got ${type}`);
      }
      if (length !== 13) {
        fail(`IHDR length must be 13, got ${length}`);
      }
      const width = data.readUInt32BE(0);
      const height = data.readUInt32BE(4);
      const bitDepth = data[8];
      const colorType = data[9];
      const compression = data[10];
      const filter = data[11];
      const interlace = data[12];
      if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
        fail(`IHDR dimensions must be ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, got ${width}x${height}`);
      }
      if (bitDepth !== EXPECTED_BIT_DEPTH || colorType !== EXPECTED_COLOR_TYPE) {
        fail(`IHDR must be 8-bit RGB (depth ${EXPECTED_BIT_DEPTH}, color type ${EXPECTED_COLOR_TYPE}), got depth ${bitDepth}, color type ${colorType}`);
      }
      if (compression !== 0 || filter !== 0 || interlace !== 0) {
        fail("IHDR must use compression 0, filter 0, interlace 0");
      }
      sawIhdr = true;
    } else if (type === "IDAT") {
      sawIdat = true;
    } else if (type === "IEND") {
      if (length !== 0) {
        fail("IEND chunk must have length 0");
      }
      if (dataEnd + 4 !== png.length) {
        fail("trailing bytes after IEND");
      }
      sawIend = true;
      break;
    }

    offset = dataEnd + 4;
  }

  if (!sawIhdr) fail("missing IHDR chunk");
  if (!sawIdat) fail("missing IDAT chunk");
  if (!sawIend) fail("missing IEND trailer — file is truncated");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, png);
  const sha256 = createHash("sha256").update(png).digest("hex");
  // Read-back verification: the copied file must be byte-identical.
  const written = readFileSync(outputPath);
  const writtenSha256 = createHash("sha256").update(written).digest("hex");
  if (writtenSha256 !== sha256) {
    fail(`read-back verification failed for ${outputPath}: sha256 ${writtenSha256} != ${sha256}`);
  }
  console.log(`wrote ${outputPath} (${png.length} bytes, sha256 ${sha256}, verified)`);
}

main();
