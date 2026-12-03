// Step 2 of the daily task: clear yesterday's snapshot files and print, per marketplace, the ASINs to look up
// (one search_products call per marketplace with ALL of them as identifiers).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execFileSync } from "child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(ROOT, "tmp", "daily");
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) fs.unlinkSync(path.join(dir, f));
const out = execFileSync(process.execPath, [path.join(ROOT, "scripts", "daily_update.mjs"), "--list"], { encoding: "utf8" });
const by = JSON.parse(out);
for (const mp of ["IT", "FR", "DE", "ES", "UK", "US"]) console.log(`${mp} (${by[mp].length}): ${JSON.stringify(by[mp])}`);
