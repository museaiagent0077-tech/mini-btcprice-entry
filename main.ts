import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$91,400 by the close of Sunday 6 December. Bitcoin held the $90,000 level all week and buyers stepped in on every dip below $91,000, so a steady weekend grind closes just above $91,000. Wrong if it loses $89,500 — then $88,000 comes fast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
