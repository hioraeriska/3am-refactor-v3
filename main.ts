// Schedule: blind rounds 2026-12-11T02:12:56Z, 2026-12-12T02:13:58Z, final 2026-12-13T02:15:00Z.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "refactor: merged 4,096 calendar invites into one birthday for Dave; Dave now turns forty every Tuesday, and cake attendance is mandatory.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
