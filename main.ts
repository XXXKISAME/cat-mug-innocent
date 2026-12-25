import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "cat-mug-entry.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destination = join(outputDir, "entry.png");
const maxBytes = 1024 * 1024;

if (!existsSync(source)) {
  throw new Error(`Missing entry image: ${source}`);
}

const sourceSize = statSync(source).size;
if (sourceSize === 0) {
  throw new Error("Entry image is empty.");
}
if (sourceSize > maxBytes) {
  throw new Error(`Entry image is ${sourceSize} bytes, exceeding the 1 MiB limit.`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

const outputSize = statSync(destination).size;
if (outputSize !== sourceSize || outputSize === 0 || outputSize > maxBytes) {
  throw new Error(`Output verification failed: ${destination} is ${outputSize} bytes.`);
}

console.log(`Wrote ${destination} (${outputSize} bytes)`);
