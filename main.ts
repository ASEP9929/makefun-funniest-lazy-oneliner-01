import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Funniest Lazy One-Liner — make.fun entry
// One original joke about being lazy, written to /output/entry.txt.
const joke =
  "My smartwatch thinks I fell. I didn't — I've just been sitting here since Tuesday.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, joke, "utf8");
