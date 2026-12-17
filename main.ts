// Boost X entry program (Node 22, standard library only).
// The entry itself is the list of X post addresses in POSTS.json.
// This program copies that list to the output directory unchanged,
// so repeated runs always produce identical bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
