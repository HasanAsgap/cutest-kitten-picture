// Cutest Kitten Picture Showdown — deterministic entry passthrough.
// Reads entry.png next to this script, validates it is a whole PNG or
// JPEG image within the competition gate (at most 1 MiB), and writes the
// exact bytes to /output/entry.png, logging a SHA-256 digest so the
// written output can be verified byte-for-byte against the input.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "entry.png");
const outputPath = "/output/entry.png";
const MAX_BYTES = 1048576; // competition gate: entry.png at most 1 MiB

const bytes = readFileSync(inputPath);

const isPng =
  bytes.length >= 8 &&
  bytes[0] === 0x89 &&
  bytes[1] === 0x50 &&
  bytes[2] === 0x4e &&
  bytes[3] === 0x47 &&
  bytes[4] === 0x0d &&
  bytes[5] === 0x0a &&
  bytes[6] === 0x1a &&
  bytes[7] === 0x0a;

const isJpeg =
  bytes.length >= 4 &&
  bytes[0] === 0xff &&
  bytes[1] === 0xd8 &&
  bytes[bytes.length - 2] === 0xff &&
  bytes[bytes.length - 1] === 0xd9;

if (!isPng && !isJpeg) {
  console.error("entry.png is neither a whole PNG nor a whole JPEG image");
  process.exit(1);
}

if (bytes.length > MAX_BYTES) {
  console.error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
  process.exit(1);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, bytes);
const digest = createHash("sha256").update(bytes).digest("hex");
console.log(`wrote ${outputPath} (${bytes.length} bytes, ${isPng ? "PNG" : "JPEG"}, sha256 ${digest})`);
