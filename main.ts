// Cat Mug entry: emit the bundled wordless image as entry.png.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(fileURLToPath(new URL(".", import.meta.url)));
const imagePath = join(rootDir, "cat-mug-entry.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.png");

if (!existsSync(imagePath)) {
  throw new Error("cat-mug-entry.jpg is missing from the entry");
}
const bytes = statSync(imagePath).size;
if (bytes === 0 || bytes > 1024 * 1024) {
  throw new Error(`cat-mug-entry.jpg must be 1 byte to 1 MiB, got ${bytes}`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(imagePath, outPath);
const written = statSync(outPath).size;
if (written !== bytes) {
  throw new Error(`cat-mug: wrote ${written} bytes, expected ${bytes}`);
}
console.log(`cat-mug: copied ${bytes} bytes to ${outPath}`);
