/**
 * Makes phone, tablet and desktop sizes of every picture in public/ and saves
 * them in public/_img. Runs before each build (npm run build). Pictures that
 * have not changed are skipped, so only the first run takes a while.
 */
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import sizes from "../lib/image-sizes.json" with { type: "json" };

const OUT = "public/_img";
const MANIFEST = `${OUT}/manifest.json`;
const WIDTHS = [...sizes.small, ...sizes.large];
const SETTINGS = JSON.stringify(sizes);

/** Same naming as lib/image-loader.ts */
const target = (url, width) => `${OUT}/${width}${url.endsWith(".webp") ? url : `${url}.webp`}`;
const exists = (file) => fs.access(file).then(() => true, () => false);

async function list(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const found = await Promise.all(
    entries.map((entry) => {
      const file = `${dir}/${entry.name}`;
      if (file === OUT) return [];
      if (entry.isDirectory()) return list(file);
      return /\.(webp|png|jpe?g|avif)$/i.test(entry.name) ? [file] : [];
    }),
  );
  return found.flat();
}

async function makeSizes(file, url, input) {
  const { width: full } = await sharp(input).metadata();
  let largest;
  for (const width of WIDTHS) {
    // Never larger than the original: wider sizes get the same file.
    if (width < full || !largest) {
      const quality = sizes.small.includes(width) ? sizes.qualitySmall : sizes.quality;
      largest = await sharp(input)
        .rotate()
        .resize({ width: Math.min(width, full) })
        .webp({ quality })
        .toBuffer();
      if (width >= full) largest.final = true;
    } else if (!largest.final) {
      largest = await sharp(input).rotate().webp({ quality: sizes.quality }).toBuffer();
      largest.final = true;
    }
    const out = target(url, width);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, largest);
  }
}

const started = Date.now();
const before = await fs.readFile(MANIFEST, "utf8").then(JSON.parse, () => ({}));
const known = before.settings === SETTINGS ? before.files : {};
const files = {};
const queue = (await list("public")).sort();
const total = queue.length;
let made = 0;

sharp.concurrency(1);
await Promise.all(
  Array.from({ length: Math.max(1, os.availableParallelism() - 1) }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      const url = file.slice("public".length);
      const input = await fs.readFile(file);
      const hash = createHash("sha1").update(input).digest("hex").slice(0, 12);
      const ready = known[url] === hash && (await Promise.all(WIDTHS.map((width) => exists(target(url, width))))).every(Boolean);
      if (!ready) {
        try {
          await makeSizes(file, url, input);
          made += 1;
        } catch (error) {
          console.error(`Could not read ${file}: ${error.message}`);
          process.exitCode = 1;
          continue;
        }
      }
      files[url] = hash;
    }
  }),
);

// Sizes of pictures that no longer exist
for (const url of Object.keys(before.files ?? {}))
  if (!files[url]) await Promise.all(WIDTHS.map((width) => fs.rm(target(url, width), { force: true })));

const sorted = Object.fromEntries(Object.entries(files).sort());
const version = createHash("sha1").update(SETTINGS + JSON.stringify(sorted)).digest("hex").slice(0, 8);
await fs.mkdir(OUT, { recursive: true });
await fs.writeFile(MANIFEST, JSON.stringify({ version, settings: SETTINGS, files: sorted }));
console.log(`Pictures: ${made} of ${total} resized in ${((Date.now() - started) / 1000).toFixed(1)} s.`);
