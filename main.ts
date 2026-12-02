// Release Notes From Real Life — one brutally honest changelog line about an
// everyday habit. Two-part assembly, then a single write to the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "v2.0: Fixed bug where motivation crashed on Mondays. ";
const LINE_B = "Known issue: socks still vanish in the laundry dimension.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B + "\n", "utf8");
