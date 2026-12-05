import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const LINE =
  "Seventeen thousand islands, one sunrise that tastes like salt and coffee, and a smile at every harbour: Indonesia does not ask you to visit, it dares you to leave.";

const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!rawOutputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Anchor every path at the script location, never at the caller's cwd.
const outputDir = resolve(here, rawOutputDir);
const outPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read the file back and verify it holds exactly the line we wrote.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: expected ${LINE.length} characters, got ${written.length}`,
  );
}
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
